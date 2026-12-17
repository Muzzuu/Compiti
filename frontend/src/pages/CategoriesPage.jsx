import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../services/api';

const initialForm = { nombre: '', color: '#2563eb', descripcion: '' };

export default function CategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    const loadCategories = async () => {
        try {
            const res = await apiRequest('/categories');
            setCategories(res.data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (editingId) {
                await apiRequest(`/categories/${editingId}`, {
                    method: 'PUT',
                    body: JSON.stringify(form)
                });
            } else {
                await apiRequest('/categories', {
                    method: 'POST',
                    body: JSON.stringify(form)
                });
            }
            setForm(initialForm);
            setEditingId(null);
            loadCategories();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleEdit = (cat) => {
        setEditingId(cat._id);
        setForm({
            nombre: cat.nombre,
            color: cat.color || '#2563eb',
            descripcion: cat.descripcion || ''
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('¿Eliminar esta categoría?')) return;
        try {
            await apiRequest(`/categories/${id}`, { method: 'DELETE' });
            setCategories(categories.filter((c) => c._id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="app-container">
            <h1 style={{ marginBottom: '1.25rem' }}>Gestión de Categorías</h1>
            {error && <div className="alert alert-error">{error}</div>}

            <div className="dashboard-layout">
                <section className="card">
                    <h2 style={{ marginBottom: '1rem', fontSize: '1.15rem' }}>
                        {editingId ? 'Editar Categoría' : 'Nueva Categoría'}
                    </h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Nombre *</label>
                            <input
                                type="text"
                                required
                                minLength={2}
                                value={form.nombre}
                                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                                placeholder="Ej: Facultad, Trabajo, Personal"
                            />
                        </div>
                        <div className="form-group">
                            <label>Color identificador</label>
                            <input
                                type="color"
                                value={form.color}
                                onChange={(e) => setForm({ ...form, color: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label>Descripción</label>
                            <textarea
                                rows={3}
                                value={form.descripcion}
                                onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
                                placeholder="Descripción de la categoría..."
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                                {editingId ? 'Guardar cambios' : 'Crear categoría'}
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

                <section>
                    {loading ? (
                        <p>Cargando categorías...</p>
                    ) : categories.length === 0 ? (
                        <div className="card">
                            <p style={{ color: 'var(--text-muted)' }}>
                                No hay categorías aún. Creá una para organizar tus tareas.
                            </p>
                        </div>
                    ) : (
                        <div className="items-grid">
                            {categories.map((cat) => (
                                <article key={cat._id} className="card item-card">
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                            <span
                                                style={{
                                                    width: '14px',
                                                    height: '14px',
                                                    borderRadius: '50%',
                                                    backgroundColor: cat.color
                                                }}
                                            />
                                            <h3 style={{ fontSize: '1.1rem' }}>{cat.nombre}</h3>
                                        </div>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                            {cat.descripcion || 'Sin descripción'}
                                        </p>
                                    </div>

                                    <div className="card-actions">
                                        <Link to={`/categories/${cat._id}`} className="btn btn-outline btn-sm">
                                            Ver detalle
                                        </Link>
                                        <button onClick={() => handleEdit(cat)} className="btn btn-primary btn-sm">
                                            Editar
                                        </button>
                                        <button onClick={() => handleDelete(cat._id)} className="btn btn-danger btn-sm">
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