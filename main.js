const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

const db = mysql.createConnection({
    host: 'mysql-10675c0a-darwingcisnero14-bb60.k.aivencloud.com',
    user: 'avnadmin',
    password: 'AVNS_7nQD2DtMpsup_VIeB8s',
    database: 'seguridad_sql',
    port: 22991
});



app.get('/login-vulnerable', (req, res) => {
    const { usuario, password } = req.query;
    
    //Con los siguientes cambios ya el loguin no sera vulnerable estos cambios se realizaron con la ayuda de IA añadiendo mas cosas para volver el login mas seguro
    // Validación básica usando Signo de esclamacion para mas seguridad
    if (!usuario || !password) {
        return res.status(400).json({ error: "Usuario y password son requeridos" });
    }
    
    if (usuario.length > 50 || password.length > 100) {
        return res.status(400).json({ error: "Longitud de campos excedida" });
    }
    
    // Consulta parametrizada
    const query = `SELECT * FROM usuarios WHERE usuario = ? AND password = ?`;
    
    db.query(query, [usuario, password], (err, result) => {
        if (err) {
            // Log del error (sin exponer ningun detalles al cliente)
            console.error('Error en consulta de login:', err);
            return res.status(500).json({ error: "Error interno del servidor" });
        }

        if (result.length > 0) {
            // Login exitoso
            res.json({ 
                message: "Usuario autentificado correctamente",
                usuario: result[0].usuario,
                // Nunca enviar el password en la respuesta
                id: result[0].id
            });
        } else {
            // Credenciales incorrectas
            res.status(401).json({ message: "Credenciales inválidas" });
        }
    });
});


app.listen(3000, () => {
    console.log( 'Server running on port 3000' );
})