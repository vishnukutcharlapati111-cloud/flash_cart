import https from 'https';
import fs from 'fs';

const itemsToSearch = [
  "Aashirvaad Shudh Chakki Whole Wheat Atta 5kg",
  "Fortune Chakki Fresh Atta 5kg",
  "Daawat Rozana Super Basmati Rice 5kg",
  "Kohinoor Super Silver Basmati Rice 5kg",
  "Tata Sampann Unpolished Toor Dal",
  "Rajdhani Chana Dal",
  "Fortune Sunlite Refined Sunflower Oil 1L",
  "Saffola Gold Pro Healthy Lifestyle Oil 1L",
  "Everest Turmeric Powder 100g",
  "MDH Garam Masala 100g",
  "Amul Taaza Homogenised Toned Milk 1L",
  "Nandini GoodLife Toned Milk 1L",
  "Britannia 100% Whole Wheat Bread",
  "Harvest Gold White Bread",
  "Farm Fresh White Eggs 12pcs",
  "Maggi 2-Minute Instant Noodles 70g",
  "YiPPee Magic Masala Noodles 60g",
  "Quaker Oats 1kg",
  "Saffola Masala Oats 39g",
  "Lays India Magic Masala Potato Chips",
  "Doritos Nacho Cheese Tortilla Chips",
  "Haldirams Bhujia Sev 400g",
  "Pepsi Soft Drink Bottle 750ml",
  "Sprite Clear Flavored Drink 750ml",
  "Tropicana Orange Juice 1L",
  "Real Fruit Power Mixed Fruit",
  "Red Bull Energy Drink 250ml",
  "Cadbury Dairy Milk Chocolate",
  "Kinder Joy Chocolate",
  "Cadbury Oreo Vanilla Creme Biscuit",
  "Parle Hide Seek Chocolate Chip",
  "Britannia Good Day Butter Cookies",
  "Sunfeast Dark Fantasy Choco Fills",
  "Surf Excel Easy Wash Detergent",
  "Ariel Matic Front Load Detergent",
  "Vim Dishwash Bar",
  "Fresho Banana Green",
  "Fresho Apple Shimla",
  "Fresho Potato",
  "Pampers Active Baby Diapers",
  "MamyPoko Pants Extra Absorb",
  "Dettol Original Bathing Soap",
  "Dove Cream Beauty Bathing Bar",
  "Head & Shoulders Anti Dandruff Shampoo",
  "Sunsilk Stunning Black Shine Shampoo"
];

const results = {};

function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // $& means the whole matched string
}

async function searchAmazon(query) {
    return new Promise((resolve) => {
        const url = `https://www.amazon.in/s?k=${encodeURIComponent(query)}`;
        https.get(url, { headers: { 
            'User-Agent': `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${Math.floor(Math.random()*100)+50}.0.0.0 Safari/537.36`,
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9'
        } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                const match = data.match(/<img class="s-image"[^>]*src="([^"]+)"/);
                if(match) {
                    // Extract high-res image url by removing size modifiers: e.g. ._AC_UL320_.jpg -> .jpg
                    const highRes = match[1].replace(/\._[^_]+\_\./, '.');
                    resolve(highRes);
                } else {
                    resolve(null);
                }
            });
        }).on('error', () => resolve(null));
    });
}

async function run() {
    for (let q of itemsToSearch) {
        let img = await searchAmazon(q);
        if(!img) {
            console.log(`Failed ${q}, retrying...`);
            await new Promise(r => setTimeout(r, 1000));
            img = await searchAmazon(q); // retry once
        }
        console.log(`[${img ? "OK" : "XX"}] ${q}: ${img || "FAILED"}`);
        results[q] = img;
        await new Promise(r => setTimeout(r, 300)); // rate limit
    }
    fs.writeFileSync('amz_data.json', JSON.stringify(results, null, 2));
    console.log("Written to amz_data.json");
}

run();
