const express = require('express');
const app = express();

const rateLimiter = require('express-rate-limit');

// Rate limiting middleware

const limiter = rateLimiter({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});

app.use(limiter);

app.get('/', (req, res) => {
  res.send('Hello, world!');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});


