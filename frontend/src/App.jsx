import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TasksPage from './pages/TasksPage';
import TaskDetailPage from './pages/TaskDetailPage';
import CategoriesPage from './pages/CategoriesPage';
import CategoryDetailPage from './pages/CategoryDetailPage';

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    <Route
                        path="/tasks"
                        element={
                            <PrivateRoute>
                                <TasksPage />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/tasks/:id"
                        element={
                            <PrivateRoute>
                                <TaskDetailPage />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/categories"
                        element={
                            <PrivateRoute>
                                <CategoriesPage />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/categories/:id"
                        element={
                            <PrivateRoute>
                                <CategoryDetailPage />
                            </PrivateRoute>
                        }
                    />

                    <Route path="*" element={<Navigate to="/tasks" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}