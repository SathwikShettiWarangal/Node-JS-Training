const http = require('http');
const url = require('url');
const { User, ChatRoom, config } = require('./modules');

const chatRooms = {
  general: new ChatRoom('general')
};

// Sample users
User.register('Alice', 'alice@example.com');
User.register('Bob', 'bob@example.com');

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const { pathname, query } = parsedUrl;

  if (req.method === 'GET' && pathname === '/getMessages') {
    const messages = chatRooms.general.getLastMessages();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(messages));
  }

  else if (req.method === 'POST' && pathname === '/sendMessage') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const { user, message } = JSON.parse(body);
        if (!user || !message) throw new Error('Missing user or message');
        if (message.length > config.MAX_MESSAGE_LENGTH) throw new Error('Message too long');

        chatRooms.general.addMessage(user, message);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Message sent successfully' }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
      }
    });
  }

  else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Route not found' }));
  }
});

server.listen(config.PORT, () => {
  console.log(`Server running on port ${config.PORT}`);
});
