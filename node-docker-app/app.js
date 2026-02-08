const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

const number = Math.floor(Math.random() * 10) + 1;

app.get("/", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>Guess The Number Game</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #1d2671, #c33764);
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #333;
        }
        .card {
          background: #fff;
          padding: 30px;
          border-radius: 10px;
          width: 350px;
          text-align: center;
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        }
        h1 {
          margin-bottom: 10px;
const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

const number = Math.floor(Math.random() * 10) + 1;

app.get("/", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>Guess The Number Game</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #1d2671, #c33764);
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #333;
        }
        .card {
          background: #fff;
          padding: 30px;
          border-radius: 10px;
          width: 350px;
          text-align: center;
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        }
        h1 {
          margin-bottom: 10px;
          color: #1d2671;
        }
        input {
          width: 80%;
          padding: 10px;
          margin: 15px 0;
          font-size: 16px;
        }
        button {
          background: #1d2671;
          color: white;
          border: none;
          padding: 10px 20px;
          cursor: pointer;
          border-radius: 5px;
          font-size: 16px;
        }
        button:hover {
          background: #c33764;
        }
        .success {
          color: green;
          margin-top: 15px;
        }
          color: red;
      </style>
    </head>
        <p>Guess a number between <b>1 and 10</b></p>

        <form method="POST">
          <button type="submit">Submit</button>
      </div>
    </body>
  `);
});
app.post("/", (req, res) => {
  const guess = Number(req.body.guess);

  if (guess === number) {
    message = `<p class="success">🎉 Correct! You guessed it right!</p>`;
  } else {
  }

  res.send(`
    <html>
    <head>
      <title>Guess Result</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background: linear-gradient(135deg, #1d2671, #c33764);
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .card {
          background: #fff;
          padding: 30px;
          border-radius: 10px;
          width: 350px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        a {
          margin-top: 15px;
          color: #1d2671;
      </style>
    </head>
    <body>
      <div class="card">
        <h2>Result</h2>
        <a href="/">🔁 Try Again</a>
    </body>
    </html>
});

  console.log("Game running on port 3000");
});
app.listen(3000, () => {
  `);
      </div>
        ${message}
        }
          font-weight: bold;
          text-decoration: none;
          display: inline-block;
        }
          text-align: center;
    message = `<p class="error">❌ Wrong guess! Try again.</p>`;
  let message = "";

    </html>
        </form>
          <input type="number" name="guess" required />
          <br/>
        <h1>🎯 Guess The Number</h1>
      <div class="card">
    <body>
        }
          margin-top: 15px;

