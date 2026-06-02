const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 7002;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`maturity-assessment-admin-frontend running at http://localhost:${port}`);
});
