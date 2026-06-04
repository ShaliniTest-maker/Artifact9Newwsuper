const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// GET / -> "Hello world" (original tutorial endpoint, preserved)
app.get('/', (req, res) => {
  res.send('Hello world');
});

// GET /good-evening -> "Good evening" (new endpoint)
app.get('/good-evening', (req, res) => {
  res.send('Good evening');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
