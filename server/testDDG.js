import https from 'https';

function searchDDG(query, brandName) {
    const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            const match = data.match(/src="\/\/external-content\.duckduckgo\.com\/iu\/\?u=([^&"]+)/i);
            if(match) {
                console.log(`"${brandName}": "${decodeURIComponent(match[1])}",`);
            } else {
                console.log(`No match for: ${brandName}`);
            }
        });
    });
}

searchDDG("Aashirvaad Atta 5kg bigbasket", "Atta");
searchDDG("Lays India's Magic Masala 52g packet", "Lays");
