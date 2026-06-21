const endpoint = 'http://localhost:5000';
const identity = 'CDNT04';

(async () => {
  try {
    const tokenRes = await fetch(`${endpoint}/api/debug/token-for-identity`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identity })
    });
    const tokenJson = await tokenRes.json();
    console.log('TOKEN_RESPONSE', tokenRes.status, JSON.stringify(tokenJson, null, 2));
    if (!tokenJson?.token) {
      return;
    }

    const reportRes = await fetch(`${endpoint}/api/reports/weekly?weeks=1`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${tokenJson.token}`
      }
    });
    const reportJson = await reportRes.json();
    console.log('REPORT_STATUS', reportRes.status);
    console.log('REPORT_RESPONSE', JSON.stringify(reportJson, null, 2));
  } catch (error) {
    console.error('ERROR', error);
  }
})();
