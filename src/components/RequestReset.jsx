import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const RequestReset = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('');
    const navigate = useNavigate();

    const handleRequest = async (e) => {
        e.preventDefault();
        try {
            // RB5: URL externa al código
            const res = await fetch(`${import.meta.env.VITE_API_URL}/request-reset`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            const data = await res.json();
            setStatus(data.message);
        } catch (err) {
            setStatus("Error de conexión con el servidor.");
        }
    };

    return (
        <div style={styles.card}>
            <h2 style={{ color: '#0056b3' }}>Recuperar Cuenta</h2>
            <form onSubmit={handleRequest}>
                <input 
                    type="email" 
                    placeholder="Tu correo institucional" 
                    onChange={(e) => setEmail(e.target.value)} 
                    style={styles.input}
                    required
                />
                <button type="submit" style={styles.button}>Enviar Enlace</button>
            </form>
            
            {status && <p style={styles.status}>{status}</p>}

            <hr style={{ margin: '20px 0', border: '0.5px solid #eee' }} />

            <button onClick={() => navigate('/')} style={styles.buttonSecondary}>
                Volver al Inicio de Sesión
            </button>
        </div>
    );
};

const styles = {
    card: { maxWidth: '400px', margin: '100px auto', padding: '30px', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', textAlign: 'center' },
    input: { width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' },
    button: { width: '100%', padding: '12px', background: '#0056b3', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
    buttonSecondary: { background: 'none', border: 'none', color: '#0056b3', cursor: 'pointer', fontSize: '14px', textDecoration: 'underline' },
    status: { marginTop: '15px', color: '#28a745', fontSize: '14px', fontWeight: '500' }
};

export default RequestReset;