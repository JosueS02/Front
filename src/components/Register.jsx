import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './styles'; // ¡Reutilizamos tu super archivo de estilos!

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/auth';

export default function Register() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [msg, setMsg] = useState('');
    const [loading, setLoading] = useState(false);
    
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        
        // Validación de contraseñas en el frontend
        if (formData.password !== formData.confirmPassword) {
            return setMsg("❌ Las contraseñas no coinciden.");
        }

        setLoading(true); 
        setMsg('');

        try {
            const res = await fetch(`${API_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    email: formData.email, 
                    password: formData.password 
                })
            });
            const data = await res.json();
            
            if (res.ok) {
                setMsg("✅ Cuenta creada exitosamente. Redirigiendo...");
                // Lo mandamos al login después de 2 segundos
                setTimeout(() => navigate('/login'), 2000);
            } else {
                setMsg("❌ " + (data.error || "El correo ya está registrado o es inválido."));
            }
        } catch (err) {
            setMsg("❌ Error de red. Verifica tu conexión.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.pageBackground}>
            <div style={styles.card}>
                <div style={styles.headerContainer}>
                    <h2 style={styles.title}>Crear Cuenta</h2>
                    <p style={styles.subtitle}>Únete a UvGestion</p>
                </div>
                
                <form onSubmit={handleRegister}>
                    <input 
                        type="email" 
                        name="email"
                        placeholder="Correo institucional" 
                        value={formData.email}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />
                    <input 
                        type="password" 
                        name="password"
                        placeholder="Contraseña segura" 
                        value={formData.password}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />
                    <input 
                        type="password" 
                        name="confirmPassword"
                        placeholder="Confirma tu contraseña" 
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        style={styles.input}
                        required
                    />
                    <button type="submit" style={loading ? styles.buttonDisabled : styles.button} disabled={loading}>
                        {loading ? 'Registrando...' : 'Registrarse'}
                    </button>
                </form>

                <div style={styles.linkContainer}>
                    <p style={{ fontSize: '14px', color: '#64748b' }}>
                        ¿Ya tienes una cuenta?{' '}
                        <a href="#" onClick={(e) => { e.preventDefault(); navigate('/login'); }} style={styles.link}>
                            Inicia sesión aquí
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