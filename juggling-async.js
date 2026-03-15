const http = require('http');
const results = [];
let count = 0;

function printResults () {
  for (let i = 0; i < 3; i++) {
    console.log(results[i]);
  }
}

function httpGet (index) {
  const url = process.argv[2 + index];
  
  http.get(url, function (response) {
    let result = '';
    response.setEncoding('utf8');
    
    response.on('data', function (data) {
      result += data;
    });
    
    response.on('end', function () {
      results[index] = result; // Зберігаємо результат на правильну позицію
      count++;
      
      // Якщо всі 3 запити завершилися, виводимо результати
      if (count === 3) {
        printResults();
      }
    });
  });
}

// Запускаємо запити паралельно
for (let i = 0; i < 3; i++) {
  httpGet(i);
}