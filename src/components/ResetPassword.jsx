import { useState } from 'react';
import styles from './styles';

const ResetPassword = () => {
    // 1. Estados para controlar el flujo
    const [paso, setPaso] = useState(1); // 1: Correo, 2: OTP, 3: Nueva Contraseña
    
    // 2. Estados para los datos del formulario
    const [email, setEmail] = useState('');
    const [codigo, setCodigo] = useState('');
    const [formData, setFormData] = useState({ nuevaPassword: '', confirmacionPassword: '' });
    
    // 3. Estados de feedback
    const [msg, setMsg] = useState('');
    const [loading, setLoading] = useState(false);

    // --- PASO 1: Pedir OTP ---
    const handleRequestOTP = async (e) => {
        e.preventDefault();
        setLoading(true); setMsg('');
        try {
            const res = await fetch('http://localhost:8080/api/auth/request-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, accion: 'CAMBIO_PASSWORD' })
            });
            const data = await res.json();
            if (res.ok) {
                setMsg("✅ " + data.message);
                setPaso(2); // Avanza a pedir el código
            } else setMsg("❌ " + data.error);
        } catch (err) {
            setMsg("❌ Error de red.");
        } finally { setLoading(false); }
    };

    // --- PASO 2: Validar OTP ---
    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        setLoading(true); setMsg('');
        try {
            const res = await fetch('http://localhost:8080/api/auth/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, accion: 'CAMBIO_PASSWORD', codigo })
            });
            const data = await res.json();
            if (res.ok) {
                setMsg("✅ " + data.message);
                setPaso(3); // Avanza a cambiar la contraseña
            } else setMsg("❌ " + data.error);
        } catch (err) {
            setMsg("❌ Error de red.");
        } finally { setLoading(false); }
    };

    // --- PASO 3: Guardar Nueva Contraseña ---
    const handleReset = async (e) => {
        e.preventDefault();
        
        // Validación rápida en el front
        if (formData.nuevaPassword !== formData.confirmacionPassword) {
            return setMsg("❌ Las contraseñas no coinciden.");
        }

        try {
            // Nota: Aquí le mandamos el email y la nueva contraseña al backend
            const res = await fetch('http://localhost:8080/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    email: email, 
                    nuevaPassword: formData.nuevaPassword 
                })
            });
            const data = await res.json();
            if (res.ok) setMsg("✅ ¡Contraseña actualizada con éxito!"); 
            else setMsg("❌ " + data.error); 
        } catch (err) {
            setMsg("❌ Error de red.");
        }
    };

    return (
        <div style={styles.pageBackground}>
            <div style={styles.card}>
                <div style={styles.headerContainer}>
                    <h2 style={styles.title}>Recuperación</h2>
                </div>
                
                {paso === 1 && (
                    <form onSubmit={handleRequestOTP}>
                        <p style={styles.subtitle}>Ingresa tu correo para recibir el código de validación.</p>
                        <br/>
                        <input type="email" placeholder="Correo institucional" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required />
                        <button type="submit" style={loading ? styles.buttonDisabled : styles.button} disabled={loading}>
                            {loading ? 'Enviando...' : 'Solicitar Código'}
                        </button>
                    </form>
                )}

                {paso === 2 && (
                    <form onSubmit={handleVerifyOTP}>
                        <p style={styles.subtitle}>Ingresa el código que enviamos a tu bandeja de entrada.</p>
                        <br/>
                        <input type="text" maxLength="6" placeholder="XXXXXX" value={codigo} onChange={(e) => setCodigo(e.target.value)} style={styles.inputOTP} required />
                        <button type="submit" style={loading ? styles.buttonDisabled : styles.button} disabled={loading}>
                            {loading ? 'Validando...' : 'Verificar Identidad'}
                        </button>
                    </form>
                )}

                {paso === 3 && (
                    <form onSubmit={handleReset}>
                        <p style={styles.subtitle}>Crea tu nueva contraseña segura.</p>
                        <br/>
                        <input type="password" placeholder="Nueva contraseña" onChange={(e) => setFormData({...formData, nuevaPassword: e.target.value})} style={styles.input} required />
                        <input type="password" placeholder="Confirmar contraseña" onChange={(e) => setFormData({...formData, confirmacionPassword: e.target.value})} style={styles.input} required />
                        <button type="submit" style={styles.button}>Actualizar Contraseña</button>
                    </form>
                )}

                {msg && (
                    <div style={msg.includes('✅') ? styles.alertSuccess : styles.alertError}>
                        {msg}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ResetPassword;