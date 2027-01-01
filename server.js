require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const app = express();

const CLIENT_ID = process.env.DISCORD_CLIENT_ID;
const CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET;
const BOT_TOKEN = process.env.DISCORD_BOT_TOKEN;
const GUILD_ID = '1581395314848432170';
const ROLE_ID = '1581395315746013233';
const REDIRECT_URI = 'https://www.watertowpsnroed.xyz';

app.get('/callback', async (req, res) => {
  const code = req.query.code;
  if (!code) return res.status(400).send('Missing code');
  const tokenRes = await fetch('https://discord.com/api/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
    }),
  });
  const tokenData = await tokenRes.json();
  if (!tokenData.access_token) return res.status(401).send('OAuth failed');
  const userRes = await fetch('https://discord.com/api/users/@me', {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });
  const user = await userRes.json();
  const memberRes = await fetch(`https://discord.com/api/guilds/${GUILD_ID}/members/${user.id}`, {
    headers: { Authorization: `Bot ${BOT_TOKEN}` },
  });
  if (!memberRes.ok) return res.status(403).send('Not a member');
  const member = await memberRes.json();
  if (!member.roles || !member.roles.includes(ROLE_ID)) return res.status(403).send('Missing serant role');
  res.redirect('/dashboard.html');
});

app.use(express.static('.'));
app.listen(process.env.PORT || 3000);
