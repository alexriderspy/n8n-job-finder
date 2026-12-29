const job = $('Start').item.json;
const facts = $json.output;
const no = [];

const degree = facts.degree.toLowerCase();
if (!/bachelor|bs|not said/.test(degree)) no.push(`for ${facts.degree} students`);
if (!/\b(US|USA|United States)\b/i.test(facts.country)) no.push(`it's in ${facts.country}`);
if (facts.graduate_from > '2028-05') no.push('I graduate too early');
if (facts.graduate_to && facts.graduate_to < '2028-05') no.push('I graduate too late');

return { ...job, ...facts, fits: no.length === 0, why: no.join(', ') };
