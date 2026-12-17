import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../services/api';

const initialForm = {
    titulo: '',
    descripcion: '',
    estado: 'pendiente',
    prioridad: 'media',
    categoria_id: ''
};

export default function TasksPage() {
    const [tasks, setTasks] = useState([]);
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    const loadData = async () => {
        try {
            const [tasksRes, catsRes] = await Promise.all([
                apiRequest('/tasks'),
                apiRequest('/categories')
            ]);
            setTasks(tasksRes.data);
            setCategories(catsRes.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const payload = {
            ...form,
            categoria_id: form.categoria_id || null
        };

        try {
            if (editingId) {
                await apiRequest(`/tasks/${editingId}`, {
                    method: 'PUT',
                    body: JSON.stringify(payload)
                });
            } else {
                await apiRequest('/tasks', {
                    method: 'POST',
                    body: JSON.stringify(payload)
                });
            }
            setForm(initialForm);
            setEditingId(null);
            loadData();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleEdit = (task) => {
        setEditingId(task._id);
        setForm({
            titulo: task.titulo,
            descripcion: task.descripcion || '',
            estado: task.estado,
            prioridad: task.prioridad,
            categoria_id: task.categoria_id?._id || ''
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('¿Seguro que deseas eliminar esta tarea?')) return;
        try {
            await apiRequest(`/tasks/${id}`, { method: 'DELETE' });
            setTasks(tasks.filter((t) => t._id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="app-container">
            <h1 style={{ marginBottom: '1.25rem' }}>Gestión de Tareas</h1>
            {error && <div className="alert alert-error">{error}</div>}

            <div className="dashboard-layout">
                {/* Formulario Crear / Editar */}
                <section className="card">
                    <h2 style={{ marginBottom: '1rem', fontSize: '1.15rem' }}>
                        {editingId ? 'Editar Tarea' : 'Nueva Tarea'}
                    </h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Título *</label>
                            <input
                                type="text"
                                required
                                value={form.titulo}
                                onChange={(e) => setForm({ ...form, titulo: e.target.value })}
                                placeholder="Ej: Entregar TP Final"
                            />
                        </div>
                        <div className="form-group">
                            <label>Descripción</label>
                            <textarea
                                rows={3}
                                value={form.descripcion}
                                onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                                placeholder="Detalles opcionales..."
                            />
                        </div>
                        <div className="form-group">
                            <label>Categoría</label>
                            <select
                                value={form.categoria_id}
                                onChange={(e) => setForm({ ...form, categoria_id: e.target.value })}
                            >
                                <option value="">Sin categoría</option>
                                {categories.map((cat) => (
                                    <option key={cat._id} value={cat._id}>
                                        {cat.nombre}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Estado</label>
                            <select
                                value={form.estado}
                                onChange={(e) => setForm({ ...form, estado: e.target.value })}
                            >
                                <option value="pendiente">Pendiente</option>
                                <option value="en_progreso">En progreso</option>
                                <option value="completada">Completada</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Prioridad</label>
                            <select
                                value={form.prioridad}
                                onChange={(e) => setForm({ ...form, prioridad: e.target.value })}
                            >
                                <option value="baja">Baja</option>
                                <option value="media">Media</option>
                                <option value="alta">Alta</option>
                            </select>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                                {editingId ? 'Guardar cambios' : 'Crear tarea'}
                            </button>
                            {editingId && (
                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={() => {
                                        setEditingId(null);
                                        setForm(initialForm);
                                    }}
                                >
                                    Cancelar
                                </button>
                            )}
                        </div>
                    </form>
                </section>

                {/* Listado de Tareas */}
                <section>
                    {loading ? (
                        <p>Cargando tareas...</p>
                    ) : tasks.length === 0 ? (
                        <div className="card">
                            <p style={{ color: 'var(--text-muted)' }}>
                                No tenés tareas creadas todavía. ¡Creá la primera desde el formulario!
                            </p>
                        </div>
                    ) : (
                        <div className="items-grid">
                            {tasks.map((task) => (
                                <article key={task._id} className="card item-card">
                                    <div>
                                        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
                                            <span className={`badge badge-${task.estado}`}>
                                                {task.estado.replace('_', ' ')}
                                            </span>
                                            <span className={`badge badge-${task.prioridad}`}>
                                                Prioridad {task.prioridad}
                                            </span>
                                        </div>

                                        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>{task.titulo}</h3>
                                        {task.descripcion && (
                                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.6rem' }}>
                                                {task.descripcion}
                                            </p>
                                        )}

                                        {task.categoria_id && (
                                            <Link
                                                to={`/categories/${task.categoria_id._id}`}
                                                style={{
                                                    display: 'inline-block',
                                                    fontSize: '0.8rem',
                                                    fontWeight: 600,
                                                    color: '#fff',
                                                    backgroundColor: task.categoria_id.color || '#2563eb',
                                                    padding: '0.15rem 0.55rem',
                                                    borderRadius: '4px',
                                                    textDecoration: 'none'
                                                }}
                                            >
                                                {task.categoria_id.nombre}
                                            </Link>
                                        )}
                                    </div>

                                    <div className="card-actions">
                                        <Link to={`/tasks/${task._id}`} className="btn btn-outline btn-sm">
                                            Ver detalle
                                        </Link>
                                        <button onClick={() => handleEdit(task)} className="btn btn-primary btn-sm">
                                            Editar
                                        </button>
                                        <button onClick={() => handleDelete(task._id)} className="btn btn-danger btn-sm">
                                            Borrar
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}