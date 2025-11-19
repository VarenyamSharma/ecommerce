require('dotenv').config();
const mongoose = require('mongoose');
const axios = require('axios');
const Product = require('./models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/bookztron';
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY || '';

async function fetchBooksForQuery(query, maxResults = 5) {
  const params = { q: query, maxResults };
  if (GOOGLE_API_KEY) params.key = GOOGLE_API_KEY;
  const url = 'https://www.googleapis.com/books/v1/volumes';
  const res = await axios.get(url, { params });
  return res.data.items || [];
}

function chooseImage(volumeInfo) {
  if (volumeInfo.imageLinks && (volumeInfo.imageLinks.thumbnail || volumeInfo.imageLinks.smallThumbnail)) {
    const t = volumeInfo.imageLinks.thumbnail || volumeInfo.imageLinks.smallThumbnail;
    return t.replace(/^http:/, 'https:');
  }
  // fallback unsplash images
  const fallbacks = [
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80',
    'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=800&q=80',
    'https://images.unsplash.com/photo-1496104679561-38b19e3b6f14?w=800&q=80',
  ];
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

async function main() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB for Google Books seeding');

  const queries = [
    'fiction',
    'science fiction',
    'history',
    'self help',
    'programming',
    'romance',
    'fantasy',
    'mystery',
    'business',
    'children',
  ];

  let inserted = 0;

  for (const q of queries) {
    console.log(`Fetching books for query: "${q}"`);
    const items = await fetchBooksForQuery(q, 6);
    for (const item of items) {
      const info = item.volumeInfo || {};
      const title = info.title || `Untitled ${item.id}`;
      const authors = (info.authors && info.authors.join(', ')) || 'Unknown';
      const description = info.description || '';
      const genre = (info.categories && info.categories[0]) || q;
      const priceFromApi = item.saleInfo && item.saleInfo.listPrice && item.saleInfo.listPrice.amount;
      const price = priceFromApi || +(Math.random() * 20 + 5).toFixed(2);
      const stock = Math.floor(Math.random() * 40) + 5;
      const images = [chooseImage(info)];

      // Avoid duplicates by title+author
      const exists = await Product.findOne({ title: title, author: authors }).lean();
      if (exists) {
        console.log(`Skipping existing: ${title} by ${authors}`);
        continue;
      }

      try {
        const doc = new Product({
          title,
          author: authors,
          description,
          price,
          genre,
          stock,
          images,
        });
        await doc.save();
        inserted++;
        console.log(`Inserted: ${title}`);
      } catch (err) {
        console.error('Error inserting', title, err.message || err);
      }
    }
  }

  console.log(`Google Books seeding complete. Inserted ${inserted} new books.`);
  await mongoose.disconnect();
  process.exit(0);
}

main().catch((err) => {
  console.error('Seeding error', err);
  process.exit(1);
});
