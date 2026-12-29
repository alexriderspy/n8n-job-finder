// Gets the text of every test job from the job API: node evals/get_texts.js
const fs = require('fs');

function clean(html) {
  return html
    .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&amp;', '&')
    .replace(/<\/(p|li|h\d|div)>/g, '\n').replace(/<[^>]+>/g, ' ')
    .replaceAll('&nbsp;', ' ').replaceAll('&#39;', "'").replaceAll('&amp;', '&')
    .replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
}

// One line of a csv file, where a value with a comma is inside quotes
const split = line => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map(m => m[1].replace(/^"|"$/g, '').replaceAll('""', '"'));
const quote = value => `"${String(value).replaceAll('"', '""')}"`;

async function main() {
  fs.mkdirSync(`${__dirname}/with_text`, { recursive: true });
  for (const file of ['questions.csv', 'unseen.csv']) {
    const rows = fs.readFileSync(`${__dirname}/${file}`, 'utf8').trim().split(/\r?\n/).slice(1).map(split);
    const lines = ['job_id,company,title,place,text,answer,reason'];
    for (const [id, company, title, place, answer, reason] of rows) {
      const name = company.toLowerCase().replaceAll(' ', '');
      const page = await fetch(`https://boards-api.greenhouse.io/v1/boards/${name}/jobs/${id}`);
      if (page.ok) lines.push([id, company, title, place, clean((await page.json()).content), answer, reason].map(quote).join(','));
      await new Promise(done => setTimeout(done, 300));   // be nice to free things
    }
    fs.writeFileSync(`${__dirname}/with_text/${file}`, lines.join('\n'));
    console.log(file, lines.length - 1, 'of', rows.length, 'jobs');
  }
}
main();
