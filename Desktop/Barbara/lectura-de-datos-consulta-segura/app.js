// 1. Llamo a mi "puente" (la conexión)
const pool = require('./db'); 

// 2. Función para traer a todos
async function obtenerUsuarios() {
    try {
        const resultado = await pool.query('SELECT * FROM usuarios');
        console.log("--- Todos los usuarios ---");
        console.table(resultado.rows); // console.table hace que se vea como una tabla real
    } catch (e) { 
        console.log("Hubo un error al obtener: " + e);
    }
}

// 3. Función para buscar por email (Seguro contra Inyección SQL)
async function obtenerUsuarioPorEmail(correo) {
    try {
        const sql = 'SELECT * FROM usuarios WHERE email = $1';
        const listaDeDatos = [correo];

        const resultado = await pool.query(sql, listaDeDatos);
        
        console.log(`--- Resultado de búsqueda para: ${correo} ---`);
        if (resultado.rows.length > 0) {
            console.log(resultado.rows[0]);
        } else {
            console.log("No se encontró ningún usuario con ese email.");
        }
    } catch (e) {
        console.log("Error buscando: " + e);
    }
}

// 4. Función principal para ejecutar todo en orden
async function iniciar() {
    await obtenerUsuarios();
    await obtenerUsuarioPorEmail('ana.garcia@example.com');
    await obtenerUsuarioPorEmail('noexiste@correo.com');
    
    // Cerramos la conexión para que el programa termine limpio
    await pool.end();
    console.log("\nProceso finalizado.");
}

iniciar();