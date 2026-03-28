const express = require('express');
const app = express();
const categoriesRouter = require('./routes/categories');

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API running');
});

app.use('/api/v1/categories', categoriesRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
