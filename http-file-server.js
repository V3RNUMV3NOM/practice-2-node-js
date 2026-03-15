const http = require('http');
const fs = require('fs');

const port = process.argv[2];
const file = process.argv[3];

const server = http.createServer(function (req, res) {
  res.writeHead(200, { 'content-type': 'text/plain' });
  // Читаємо файл і направляємо його потік прямо у відповідь
  fs.createReadStream(file).pipe(res);
});

server.listen(Number(port));