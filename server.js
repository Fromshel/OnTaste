const express = require('express');
const mysql = require('mysql2');
const app = express();
const port = 3000;


const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      
  password: 'your_password', 
  database: 'ontaste' 
});

// Проверка соединения
db.connect((err) => {
  if (err) {
    console.error('Ошибка подключения к базе:', err);
    return;
  }
  console.log('Успешное подключение к базе!');
});

// Пример маршрута
app.get('/', (req, res) => {
  res.send('Сервер работает! 👌');
});

// Запуск сервера
app.listen(port, () => {
  console.log(`Сервер запущен: http://localhost:${port}`);
});
