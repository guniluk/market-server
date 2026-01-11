let http = require('http');
const hostname = '127.0.0.1';
const port = 8080;

const server = http.createServer((req, res) => {
  const path = req.url;
  const method = req.method;
  if (path === '/products') {
    if (method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify([
          { name: 'Product 1', price: 100 },
          { name: 'Product 2', price: 200 },
          { name: 'Product 3', price: 300 },
        ])
      );
    } else if (method === 'POST') {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk.toString();
      });
      req.on('end', () => {
        console.log(body);
        res.end('Product created@@@@@@@@@');
      });
    }
  }
});
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
