const express = require("express");
const app = express();
const port = 3000;

app.get("/sms", (req, res) => {
  const { receiver, body } = req.query;

  if (!receiver || !body) {
    return res.status(400).json({
      error: "Required parameters: receiver and body",
    });
  }

  const smsUrl = `sms:${receiver}?body=${encodeURIComponent(body)}`;
  res.redirect(smsUrl);
});

app.get("/", (req, res) => {
  res.send(`
        <h1>SMS API</h1>
        <p>Usage: <code>/sms?receiver={number}&body={text}</code></p>
        <p>Example: <a href="/sms?receiver=0000&body=ABCD">/sms?receiver=0000&body=ABCD</a></p>
    `);
});

app.listen(port, () => {
  console.log(`SMS API running at http://localhost:${port}`);
});
