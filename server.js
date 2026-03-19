const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

const configuredTarget = "https://estudentsleague.com";
const normalizedTarget = configuredTarget.replace(/\/$/, "");

if (!/^https?:\/\//i.test(normalizedTarget)) {
  throw new Error("NEW_DOMAIN must include protocol, for example: https://new-domain.com");
}

app.use((req, res) => {
  const destination = `${normalizedTarget}${req.originalUrl}`;
  res.redirect(301, destination);
});

app.listen(port, () => {
  console.log(`Redirect app listening on port ${port} -> ${normalizedTarget}`);
});

