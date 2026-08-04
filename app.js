const http = require('http');
http.createServer((req, res) => {
  res.end('Hello from my Docker container!');
}).listen(3000);
console.log('Server running on port 3000');
