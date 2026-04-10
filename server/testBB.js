import https from 'https';

const searchBigBasket = (query) => {
  const options = {
    hostname: 'www.bigbasket.com',
    port: 443,
    path: `/custompage/getsearchdata/?slug=${encodeURIComponent(query)}`,
    method: 'GET',
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    }
  };

  https.get(options, (res) => {
    let rawData = '';
    res.on('data', (chunk) => rawData += chunk);
    res.on('end', () => {
      try {
        const parsedData = JSON.parse(rawData);
        const item = parsedData.json_data.tab_info[0].product_info.products[0];
        console.log(`Query: ${query}`);
        console.log(`Name: ${item.default_variant_product_description}`);
        console.log(`Image: ${item.default_variant_image}`);
      } catch (e) {
        console.error("Error parsing/finding:", e.message);
      }
    });
  }).on('error', (e) => {
    console.error(e);
  });
};

searchBigBasket("maggi noodles");
searchBigBasket("aashirvaad atta");
