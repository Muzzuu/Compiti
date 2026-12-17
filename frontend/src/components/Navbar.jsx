import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { isAuthenticated, user, logoutSession } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutSession();
        navigate('/login');
    };

    return (
        <header className="navbar">
            <div className="navbar-inner">
                <Link to={isAuthenticated ? '/tasks' : '/login'} className="navbar-brand">
                    Compiti
                </Link>

                <nav className="navbar-links">
                    {isAuthenticated ? (
                        <>
                            <NavLink to="/tasks" className="nav-link">Mis Tareas</NavLink>
                            <NavLink to="/categories" className="nav-link">Categorías</NavLink>
                            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                Hola, <strong>{user?.nombre}</strong>
                            </span>
                            <button onClick={handleLogout} className="btn btn-outline btn-sm">
                                Salir
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login" className="nav-link">Iniciar Sesión</NavLink>
                            <NavLink to="/register" className="nav-link">Registrarse</NavLink>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}