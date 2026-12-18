const http = require('node:http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });

  if (req.url === '/health') {
    return res.end(JSON.stringify({ status: 'ok' }));
  }

  res.end(JSON.stringify({ message: 'Hola desde lab-api' }));
});

server.listen(PORT, () => {
  console.log(`lab-api escuchando en el puerto ${PORT}`);
});