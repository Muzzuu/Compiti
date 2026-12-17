import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../services/api';

export default function CategoryDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [category, setCategory] = useState(null);
    const [relatedTasks, setRelatedTasks] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([apiRequest(`/categories/${id}`), apiRequest('/tasks')])
            .then(([catRes, tasksRes]) => {
                setCategory(catRes.data);
                const filtered = tasksRes.data.filter((t) => t.categoria_id?._id === id);
                setRelatedTasks(filtered);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    const handleDelete = async () => {
        if (!window.confirm('¿Eliminar esta categoría?')) return;
        try {
            await apiRequest(`/categories/${id}`, { method: 'DELETE' });
            navigate('/categories');
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) return <div className="app-container"><p>Cargando categoría...</p></div>;

    return (
        <div className="app-container">
            <Link to="/categories" className="btn btn-outline btn-sm" style={{ marginBottom: '1rem' }}>
                ← Volver a Categorías
            </Link>

            {error && <div className="alert alert-error">{error}</div>}

            {category && (
                <div className="card" style={{ maxWidth: '720px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                        <span
                            style={{
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                backgroundColor: category.color
                            }}
                        />
                        <h1>{category.nombre}</h1>
                    </div>

                    <p style={{ marginBottom: '1rem' }}>
                        <strong>Descripción:</strong> {category.descripcion || 'Sin descripción.'}
                    </p>

                    <div style={{ marginBottom: '1.25rem' }}>
                        <strong>Tareas en esta categoría ({relatedTasks.length}):</strong>
                        {relatedTasks.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.4rem' }}>
                                No hay tareas asignadas a esta categoría.
                            </p>
                        ) : (
                            <ul style={{ marginTop: '0.5rem', paddingLeft: '1.25rem' }}>
                                {relatedTasks.map((t) => (
                                    <li key={t._id} style={{ marginBottom: '0.3rem' }}>
                                        <Link to={`/tasks/${t._id}`}>{t.titulo}</Link> ({t.estado.replace('_', ' ')})
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <button onClick={handleDelete} className="btn btn-danger btn-sm">
                        Eliminar categoría
                    </button>
                </div>
            )}
        </div>
    );
}
