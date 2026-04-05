const http = require('http');

// 1. Create the server
const server = http.createServer((req, res) => {
  // 2. Set the response header
  res.writeHead(200, {'Content-Type': 'text/plain'});
  
  // 3. Send the response body
  res.end('Hello World\n');
}).listen(5000)