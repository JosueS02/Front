const styles = {
    // Fondo moderno con gradiente suave
    pageBackground: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #e2e8f0 0%, #edf2f7 100%)',
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    },
    // Tarjeta más redondeada y con sombra amplia
    card: {
        width: '100%',
        maxWidth: '420px',
        padding: '40px 30px',
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.05)',
        boxSizing: 'border-box'
    },
    headerContainer: {
        textAlign: 'center',
        marginBottom: '30px'
    },
    title: {
        color: '#1a202c',
        fontSize: '28px',
        fontWeight: '800',
        margin: '0 0 8px 0'
    },
    subtitle: {
        color: '#718096',
        fontSize: '15px',
        margin: '0',
        lineHeight: '1.5'
    },
    input: {
        width: '100%',
        padding: '14px 16px',
        marginBottom: '20px',
        borderRadius: '10px',
        border: '1px solid #e2e8f0',
        backgroundColor: '#f8fafc',
        fontSize: '15px',
        color: '#2d3748',
        boxSizing: 'border-box',
        outline: 'none'
    },
    // Estilo especial para el código de 6 dígitos
    inputOTP: {
        width: '100%',
        padding: '16px',
        marginBottom: '20px',
        borderRadius: '10px',
        border: '2px solid #cbd5e1',
        backgroundColor: '#ffffff',
        fontSize: '28px',
        fontWeight: 'bold',
        textAlign: 'center',
        letterSpacing: '12px',
        color: '#0f172a',
        boxSizing: 'border-box',
        outline: 'none'
    },
    button: {
        width: '100%',
        padding: '15px',
        backgroundColor: '#1e293b', // Un tono oscuro muy elegante y neutral
        color: '#ffffff',
        border: 'none',
        borderRadius: '10px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'pointer'
    },
    buttonDisabled: {
        width: '100%',
        padding: '15px',
        backgroundColor: '#94a3b8',
        color: '#ffffff',
        border: 'none',
        borderRadius: '10px',
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: 'not-allowed'
    },
    linkContainer: {
        textAlign: 'center',
        marginTop: '25px'
    },
    link: {
        color: '#3b82f6',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: '600'
    },
    alertSuccess: {
        marginTop: '20px', padding: '12px', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '8px', fontSize: '14px', textAlign: 'center', fontWeight: '500'
    },
    alertError: {
        marginTop: '20px', padding: '12px', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '8px', fontSize: '14px', textAlign: 'center', fontWeight: '500'
    }
};

export default styles;