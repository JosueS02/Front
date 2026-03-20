import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './styles';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/auth';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [msg, setMsg] = useState('');
    const [loading, setLoading] = useState(false);
    
    // Si usas react-router-dom para cambiar de página
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMsg('');

        try {
            const res = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();

            if (res.ok) {
                setMsg("✅ " + (data.message || "Inicio de sesión exitoso"));
                // Aquí podrías guardar el token o redirigir al dashboard:
                // navigate('/dashboard');
            } else {
                setMsg("❌ " + (data.error || "Credenciales incorrectas"));
            }
        } catch (err) {
            setMsg("❌ Error de conexión con el servidor.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.pageBackground}>
            <div style={styles.card}>
                <div style={styles.headerContainer}>
                    <h2 style={styles.title}>Iniciar Sesión</h2>
                    <p style={styles.subtitle}>Ingresa a tu cuenta de UvGestion</p>
                </div>
                
                <form onSubmit={handleLogin}>
                    <input 
                        type="email" 
                        placeholder="Correo institucional" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={styles.input}
                        required
                    />
                    <input 
                        type="password" 
                        placeholder="Contraseña" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={styles.input}
                        required
                    />
                    <button type="submit" style={loading ? styles.buttonDisabled : styles.button} disabled={loading}>
                        {loading ? 'Verificando...' : 'Entrar'}
                    </button>
                </form>

                <div style={styles.linkContainer}>
                    <a href="#" onClick={(e) => { e.preventDefault(); navigate('/recuperar'); }} style={styles.link}>
                        ¿Olvidaste tu contraseña?
                    </a>
                    <p style={{ fontSize: '14px', color: '#64748b', marginTop: '15px' }}>
                        ¿No tienes cuenta?{' '}
                        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/registro'); }} style={styles.link}>
                            Regístrate aquí
                        </a>
                    </p>
                </div>

                {msg && (
                    <div style={msg.includes('✅') ? styles.alertSuccess : styles.alertError}>
                        {msg}
                    </div>
                )}
            </div>
        </div>
    );
}