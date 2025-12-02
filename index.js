const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Ruta GET
app.get('/api/status', (req, res) => {
	res.json({
		isClient: true,
		timestamp: new Date().toISOString(),
		environment: process.env.NODE_ENV || 'development',
		message: 'API funcionando correctamente 🚀',
	});
});

// Arrancar servidor
app.listen(PORT, () => {
	console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
