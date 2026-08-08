const cheerio = require('cheerio');

async function scrape(url) {
  const res = await fetch(url);
  const html = await res.text();
  const $ = cheerio.load(html);
  console.log('---TEXT FROM ' + url + '---');
  $('p, h1, h2, h3, h4, div.text, span.text').each((i, el) => {
    const text = $(el).text().trim();
    if(text.length > 20) {
      console.log(text.replace(/\s+/g, ' '));
    }
  });
}

(async () => {
  await scrape('https://sheelinstitute.com/default.aspx');
  await scrape('https://sheelinstitute.com/mission-vision.aspx');
})();
