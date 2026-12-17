import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../services/api';

export default function TaskDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [task, setTask] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        apiRequest(`/tasks/${id}`)
            .then((res) => setTask(res.data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    const handleDelete = async () => {
        if (!window.confirm('¿Eliminar esta tarea definitivamente?')) return;
        try {
            await apiRequest(`/tasks/${id}`, { method: 'DELETE' });
            navigate('/tasks');
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) return <div className="app-container"><p>Cargando detalle...</p></div>;

    return (
        <div className="app-container">
            <Link to="/tasks" className="btn btn-outline btn-sm" style={{ marginBottom: '1rem' }}>
                ← Volver a Tareas
            </Link>

            {error && <div className="alert alert-error">{error}</div>}

            {task && (
                <div className="card" style={{ maxWidth: '720px' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
                        <span className={`badge badge-${task.estado}`}>{task.estado.replace('_', ' ')}</span>
                        <span className={`badge badge-${task.prioridad}`}>Prioridad {task.prioridad}</span>
                    </div>

                    <h1 style={{ marginBottom: '0.75rem' }}>{task.titulo}</h1>

                    <p style={{ marginBottom: '1rem', color: 'var(--text)' }}>
                        <strong>Descripción:</strong> {task.descripcion || 'Sin descripción cargada.'}
                    </p>

                    <p style={{ marginBottom: '1rem' }}>
                        <strong>Categoría asociada:</strong>{' '}
                        {task.categoria_id ? (
                            <Link to={`/categories/${task.categoria_id._id}`} style={{ fontWeight: 600 }}>
                                {task.categoria_id.nombre}
                            </Link>
                        ) : (
                            <span style={{ color: 'var(--text-muted)' }}>Ninguna</span>
                        )}
                    </p>

                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                        Creada el: {new Date(task.createdAt).toLocaleString()}
                    </p>

                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <Link to="/tasks" className="btn btn-primary btn-sm">Ir a editar</Link>
                        <button onClick={handleDelete} className="btn btn-danger btn-sm">Eliminar tarea</button>
                    </div>
                </div>
            )}
        </div>
    );
}