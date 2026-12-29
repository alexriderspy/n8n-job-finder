// The word after boards.greenhouse.io/ in a company's job page
const companies = ['scaleai', 'databricks', 'figma', 'stripe', 'duolingo', 'waymo', 'lyft',
  'instacart', 'cloudflare', 'datadog', 'pinterest', 'twitch', 'roblox', 'coinbase', 'epicgames', 'riotgames'];

return companies.map(name => ({ company: name }));
