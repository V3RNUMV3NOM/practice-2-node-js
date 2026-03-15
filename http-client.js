const http = require('http');
const url = process.argv[2];

http.get(url, function (response) {
  response.setEncoding('utf8');
  
  // Виводимо дані по мірі їх надходження
  response.on('data', console.log);
  
  // Обробка помилок
  response.on('error', console.error);
}).on('error', console.error);