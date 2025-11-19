require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/bookztron';

async function main() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB for seeding');

  // Optional: clear existing products
  await Product.deleteMany({});
  console.log('Cleared existing products');

  const books = [
    {
      title: 'The Midnight Library',
      author: 'Matt Haig',
      description: 'A novel about alternate lives and second chances.',
      price: 12.99,
      genre: 'Fiction',
      stock: 25,
      images: ['https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80'],
    },
    {
      title: 'Atomic Habits',
      author: 'James Clear',
      description: 'An easy & proven way to build good habits & break bad ones.',
      price: 16.5,
      genre: 'Self-Help',
      stock: 40,
      images: ['https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=800&q=80'],
    },
    {
      title: 'Educated',
      author: 'Tara Westover',
      description: 'A memoir about family, loss and the struggle for a better future.',
      price: 14.0,
      genre: 'Memoir',
      stock: 18,
      images: ['https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80'],
    },
    {
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      description: 'A portrait of the Jazz Age in all of its decadence and excess.',
      price: 9.99,
      genre: 'Classic',
      stock: 10,
      images: ['https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80'],
    },
    {
      title: 'Dune',
      author: 'Frank Herbert',
      description: 'A science fiction saga of politics, religion, and ecology.',
      price: 18.0,
      genre: 'Science Fiction',
      stock: 30,
      images: ['https://images.unsplash.com/photo-1544937954-6d1f9fbc9f44?w=800&q=80'],
    },
    {
      title: 'Becoming',
      author: 'Michelle Obama',
      description: 'A memoir by the former First Lady of the United States.',
      price: 17.0,
      genre: 'Memoir',
      stock: 20,
      images: ['https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?w=800&q=80'],
    },
    {
      title: 'The Alchemist',
      author: 'Paulo Coelho',
      description: 'A fable about following your dream.',
      price: 11.0,
      genre: 'Fiction',
      stock: 50,
      images: ['https://images.unsplash.com/photo-1505925456530-9a4a3a6f5e2a?w=800&q=80'],
    },
    {
      title: 'Sapiens: A Brief History of Humankind',
      author: 'Yuval Noah Harari',
      description: 'A brief history of humankind from the Stone Age to the 21st century.',
      price: 19.5,
      genre: 'History',
      stock: 15,
      images: ['https://images.unsplash.com/photo-1496104679561-38b19e3b6f14?w=800&q=80'],
    },
    {
      title: 'The Road',
      author: 'Cormac McCarthy',
      description: 'A post-apocalyptic tale of a father and his son.',
      price: 13.5,
      genre: 'Fiction',
      stock: 12,
      images: ['https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80'],
    },
    {
      title: 'The Pragmatic Programmer',
      author: 'Andrew Hunt & David Thomas',
      description: 'Your journey to mastery of software development.',
      price: 24.99,
      genre: 'Programming',
      stock: 22,
      images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80'],
    },
  ];

  const created = await Product.insertMany(books);
  console.log(`Inserted ${created.length} products`);

  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');
  process.exit(0);
}

main().catch((err) => {
  console.error('Seeding error', err);
  process.exit(1);
});
