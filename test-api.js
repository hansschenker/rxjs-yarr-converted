const url = 'https://hacks.mozilla.org/category/es6-in-depth/feed/';
const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}`;

console.log(`Fetching ${apiUrl}`);

fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
        console.log(JSON.stringify(data, null, 2));
    })
    .catch(err => {
        console.error('Error:', err);
    });
