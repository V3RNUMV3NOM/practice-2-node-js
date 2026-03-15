const http = require('http');
const url = require('url');

const server = http.createServer(function (req, res) {
  const parsedUrl = url.parse(req.url, true);
  const time = new Date(parsedUrl.query.iso);
  let result;

  // Обробка першого шляху
  if (parsedUrl.pathname === '/api/parsetime') {
    result = {
      hour: time.getHours(),
      minute: time.getMinutes(),
      second: time.getSeconds()
    };
  } 
  // Обробка другого шляху
  else if (parsedUrl.pathname === '/api/unixtime') {
    result = { unixtime: time.getTime() };
  }

  // Відправляємо JSON, якщо шлях правильний
  if (result) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(result));
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(Number(process.argv[2]));