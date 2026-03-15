const http = require('http');
const url = process.argv[2];

http.get(url, function (response) {
  let result = '';
  response.setEncoding('utf8');
  
  response.on('data', function (data) {
    result += data; // Збираємо дані до купи
  });
  
  response.on('end', function () {
    // Коли дані закінчилися, виводимо результат
    console.log(result.length);
    console.log(result);
  });
  
  response.on('error', console.error);
}).on('error', console.error);