const job = $json;

// The text comes as a web page. Turn it into plain text.
const text = job.content
  .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&amp;', '&')
  .replace(/<\/(p|li|h\d|div)>/g, '\n')
  .replace(/<[^>]+>/g, ' ')
  .replaceAll('&nbsp;', ' ').replaceAll('&#39;', "'").replaceAll('&amp;', '&').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();

return { job_id: String(job.id), company: job.company_name, title: job.title, place: job.location.name, link: job.absolute_url, text };
