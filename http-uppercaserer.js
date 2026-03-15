const http = require('http');

const server = http.createServer(function (req, res) {
  // Відхиляємо все, що не є POST-запитом
  if (req.method !== 'POST') {
    return res.end('Send me a POST\n');
  }

  let body = '';
  
  // Збираємо дані і перетворюємо їх у верхній регістр
  req.on('data', function (chunk) {
    body += chunk.toString().toUpperCase();
  });

  req.on('end', function () {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(body);
  });
});

server.listen(Number(process.argv[2]));