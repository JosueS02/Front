import readline from 'readline';

// Configuramos la consola para leer y escribir
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Función auxiliar para usar async/await con readline
const pregunta = (texto) => new Promise(resolve => rl.question(texto, resolve));

const BASE_URL = 'http://localhost:8080/api/auth';

async function iniciarSesion() {
    console.log('\n--- 🔐 INICIO DE SESIÓN ---');
    const email = await pregunta('📧 Correo institucional: ');
    const password = await pregunta('🔑 Contraseña: ');

    try {
        console.log('\n⏳ Conectando con el servidor...');
        const res = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();

        if (res.ok) {
            console.log(`\n✅ [ACCESO CONCEDIDO] Bienvenido, ${data.email}`);
        } else {
            console.log(`\n❌ [ERROR] ${data.error || 'Credenciales incorrectas'}`);
        }
    } catch (err) {
        console.log('\n🚨 [ERROR DE RED] No se pudo conectar al servidor en el puerto 8080.');
    }
}

async function registrarUsuario() {
    console.log('\n--- 📝 REGISTRO DE USUARIO ---');
    const email = await pregunta('📧 Nuevo correo: ');
    const password = await pregunta('🔑 Nueva contraseña (min 12 caracteres, símbolos, etc.): ');

    try {
        console.log('\n⏳ Enviando datos al servidor...');
        const res = await fetch(`${BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();

        if (res.ok) {
            console.log(`\n✅ [ÉXITO] ${data.message}`);
        } else {
            console.log(`\n❌ [ERROR] ${data.error}`);
        }
    } catch (err) {
        console.log('\n🚨 [ERROR DE RED] No se pudo conectar al servidor en el puerto 8080.');
    }
}

async function recuperarContrasena() {
    console.log('\n--- 🔄 RECUPERACIÓN DE CONTRASEÑA (Protegido por OTP) ---');
    const email = await pregunta('📧 Ingresa tu correo institucional: ');

    try {
        // PASO 1: Solicitar el código al servidor
        console.log('\n⏳ Solicitando código de seguridad al servidor...');
        const reqRes = await fetch(`${BASE_URL}/request-otp`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, accion: "CAMBIO_PASSWORD" })
        });
        const reqData = await reqRes.json();

        // Si el correo no existe, cortamos el proceso aquí
        if (!reqRes.ok) {
            console.log(`\n❌ [ERROR] ${reqData.error || 'No se pudo generar el código.'}`);
            return; 
        }

        console.log(`\n📩 [ÉXITO] ${reqData.message}`);
        console.log('👀 (Para esta prueba, revisa la consola de tu NetBeans para ver el código)');

        // PASO 2: Leer el código del usuario y validarlo
        const codigo = await pregunta('\n🔢 Ingresa el código temporal de 6 dígitos: ');
        console.log('\n⏳ Validando identidad...');

        const valRes = await fetch(`${BASE_URL}/verify-otp`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, accion: "CAMBIO_PASSWORD", codigo })
        });
        const valData = await valRes.json();

        // Evaluamos si el "guardia de seguridad" nos dejó pasar
        if (valRes.ok) {
            console.log(`\n✅ [ACCESO CONCEDIDO] ${valData.message}`);
            console.log('🔓 (En este punto, el sistema ya te dejaría ingresar tu nueva contraseña)');
            // Nota: Aquí más adelante puedes pedir la nueva contraseña y enviarla a tu BD
        } else {
            // Aquí mostrará los errores de "Código expirado" o "Intentos excedidos"
            console.log(`\n❌ [ACCESO DENEGADO] ${valData.error}`);
        }

    } catch (err) {
        console.log('\n🚨 [ERROR DE RED] Asegúrate de que tu contenedor de Spring Boot esté corriendo.');
    }
}

async function mostrarMenu() {
    while (true) {
        console.log('\n=======================================');
        console.log(' 🎓 UvGestion - Cliente de Consola (CLI)');
        console.log('=======================================');
        console.log('1. Iniciar Sesión');
        console.log('2. Registrar Nuevo Usuario');
        console.log('3. Solicitar Recuperación de Contraseña');
        console.log('4. Salir');
        
        const opcion = await pregunta('\nElige una opción (1-4): ');

        if (opcion === '1') {
            await iniciarSesion();
        } else if (opcion === '2') {
            await registrarUsuario();
        } else if (opcion === '3') {
            await recuperarContrasena(); // <-- Aquí llamamos a la nueva función
        } else if (opcion === '4') {
            console.log('\n👋 ¡Hasta luego! Cerrando CLI de UvGestion...');
            rl.close();
            break;
        } else {
            console.log('\n⚠️ Opción no válida. Intenta de nuevo.');
        }
    }
}


// Arrancamos el programa
mostrarMenu();