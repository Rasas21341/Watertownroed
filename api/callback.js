const fetch = require('node-fetch');

module.exports = async (req, res) => {
  const code = req.query.code;
  const state = req.query.state;
  if (!code) return res.status(400).send('Missing code');
  const CLIENT_ID = process.env.DISCORD_CLIENT_ID || '1588006490336141477';
  const CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET || 'IDOGBHraa4oP0DRC7LIyjz2bE54hjAzD';
  const BOT_TOKEN = process.env.DISCORD_BOT_TOKEN || 'MTU4ODAwNjQ5MDMzNjE0MTQ3Nw.GCKZPN.vuv-DSgG2TDxesn64Fw61suC1-rIsnxsgFYELA';
  const GUILD_ID = '1581395314848432170';
  const TEACHER_ROLE_ID = '1581395315746013233';
  const STUDENT_ROLE_ID = '1581395315078991997';
  const REDIRECT_URI = 'https://www.watertowpsnroed.xyz/api/callback';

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
  if (!tokenData.access_token) return res.status(401).send('OAuth failed: ' + JSON.stringify(tokenData));
  const userRes = await fetch('https://discord.com/api/users/@me', {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });
  const user = await userRes.json();
  const memberRes = await fetch(`https://discord.com/api/users/@me/guilds/${GUILD_ID}/member`, {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });
  if (!memberRes.ok) return res.status(403).send('Not a member: ' + (await memberRes.text()));
  const member = await memberRes.json();
  const roleId = state === 'student' ? STUDENT_ROLE_ID : TEACHER_ROLE_ID;
  const dest = state === 'student' ? '/student.html' : '/dashboard.html';
  const failMsg = state === 'student' ? 'Not Assigned Grade Level yet' : 'Missing serant role';
  if (!member.roles || !member.roles.includes(roleId)) return res.status(403).send(failMsg);
  res.redirect(dest);
};
