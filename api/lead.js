const CRM_URL = 'https://thequotemasters.com/crm_api/api.php?action=push_lead';
const INDUSTRY_ID = 23; // Janitorial / commercial cleaning
const MAX_FIELD_LENGTH = 500;

function clean(value) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, MAX_FIELD_LENGTH);
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', 'https://janitorialcleaninghigley.com');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ success: false, error: 'Method not allowed' });
    return;
  }

  const token = process.env.CRM_API_TOKEN;
  if (!token) {
    res.status(500).json({ success: false, error: 'Server misconfiguration' });
    return;
  }

  const body = req.body || {};

  const name = clean(body.name);
  const phone = clean(body.phone).replace(/[^\d+]/g, '');
  const email = clean(body.email);

  if (!name || !phone) {
    res.status(400).json({ success: false, error: 'Name and phone are required' });
    return;
  }
  if (email && !isValidEmail(email)) {
    res.status(400).json({ success: false, error: 'Invalid email address' });
    return;
  }

  const [firstName, ...rest] = name.split(/\s+/);
  const lastName = rest.join(' ') || firstName;

  const noteParts = [
    clean(body.message),
    body.service ? `Service: ${clean(body.service)}` : '',
    body.sqft ? `Sq ft: ${clean(body.sqft)}` : '',
    body.restrooms ? `Restrooms: ${clean(body.restrooms)}` : '',
    body.title ? `Title: ${clean(body.title)}` : '',
  ].filter(Boolean);

  const payload = {
    zip: '',
    customer: {
      company_name: clean(body.company || body.facility),
      first_name: firstName,
      last_name: lastName,
      position: clean(body.title),
      phone,
      email,
      email2: '',
      address: clean(body.address || body.facility),
      service_address: clean(body.address || body.facility),
      notes: noteParts.join(' | '),
    },
    industry: INDUSTRY_ID,
    questions: [],
    appointments: [],
    number_of_quotes: '1',
    utm_source: clean(body.utm_source),
  };

  try {
    const crmResponse = await fetch(CRM_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const text = await crmResponse.text();

    if (!crmResponse.ok) {
      res.status(502).json({ success: false, error: 'CRM rejected the request' });
      return;
    }

    res.status(200).json({ success: true, crm: text });
  } catch (err) {
    res.status(502).json({ success: false, error: 'Unable to reach CRM' });
  }
};
