const fetch = require('node-fetch');

test('API endpoint responds', async () => {
  const res = await fetch('http://wannadoservers.com/api/health');
  expect(res.status).toBe(200);
});