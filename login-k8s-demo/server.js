const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('views'));

const USER = { username: "admin", password: "123456" };

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === USER.username && password === USER.password) {
    res.send(`<h2>Đăng nhập thành công!</h2>`);
  } else {
    res.send(`<h2>Sai tài khoản hoặc mật khẩu!</h2>`);
  }
});

app.listen(PORT, () => console.log(`Server chạy tại cổng ${PORT}`));
