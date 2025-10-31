const express = require('express');
const app = express();

// Heroku надає порт через змінну оточення 'PORT'
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Привіт, це мій додаток на Express, розгорнутий на Heroku!');
});

app.listen(PORT, () => {
  console.log(`Сервер запущено на порті ${PORT}`);
});