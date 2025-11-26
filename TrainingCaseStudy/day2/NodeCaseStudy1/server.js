const http = require('http');
const { User, users, billingSummary, config } = require('./modules');

const alice = new User('Alice', 'alice@example.com');
const bob = new User('Bob', 'bob@example.com');
users.push(alice, bob);

(async () => {
  await alice.uploadFile('file1.txt', 'Hello from Alice');
  await bob.uploadFile('file2.txt', 'Hi, this is Bob');

  const server = http.createServer((req, res) => {
    if (req.url === '/billing') {
      const summary = billingSummary(users);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(summary));
    } else {
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end('Welcome to the Secure File Upload and Billing System');
    }
  });

  server.listen(config.PORT, () => {
    console.log(`Server running on port ${config.PORT}`);
  });
})();
