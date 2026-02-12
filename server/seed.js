const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Book = require('./models/Book');

dotenv.config();

const sampleBooks = [
    {
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        genre: 'Fiction',
        description: 'A story of the mysteriously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan.',
        rating: 4.5,
        pageCount: 180,
        isRead: true,
        coverColor: '#6366f1',
    },
    {
        title: 'Dune',
        author: 'Frank Herbert',
        genre: 'Sci-Fi',
        description: 'Set in the distant future, the saga chronicles the struggles of noble families for control of the desert planet Arrakis.',
        rating: 5,
        pageCount: 688,
        isRead: true,
        coverColor: '#f59e0b',
    },
    {
        title: 'Sapiens: A Brief History of Humankind',
        author: 'Yuval Noah Harari',
        genre: 'Non-Fiction',
        description: 'A sweeping narrative of humanity\'s creation and evolution that explores how biology and history have defined our understanding of what it means to be human.',
        rating: 4.5,
        pageCount: 464,
        isRead: true,
        coverColor: '#10b981',
    },
    {
        title: 'The Name of the Wind',
        author: 'Patrick Rothfuss',
        genre: 'Fantasy',
        description: 'A hero\'s journey told by the hero himself, recounting his transformation from a young boy to the most notorious wizard his world has ever seen.',
        rating: 4.8,
        pageCount: 662,
        isRead: false,
        coverColor: '#ef4444',
    },
    {
        title: 'Atomic Habits',
        author: 'James Clear',
        genre: 'Self-Help',
        description: 'An easy and proven way to build good habits and break bad ones.',
        rating: 4.7,
        pageCount: 320,
        isRead: true,
        coverColor: '#3b82f6',
    },
    {
        title: 'The Silent Patient',
        author: 'Alex Michaelides',
        genre: 'Thriller',
        description: 'A woman shoots her husband five times and then never speaks another word.',
        rating: 4.2,
        pageCount: 325,
        isRead: false,
        coverColor: '#8b5cf6',
    },
    {
        title: 'A Brief History of Time',
        author: 'Stephen Hawking',
        genre: 'Science',
        description: 'An exploration of the universe, from the Big Bang to black holes, written for the non-specialist reader.',
        rating: 4.6,
        pageCount: 256,
        isRead: false,
        coverColor: '#06b6d4',
    },
    {
        title: 'Pride and Prejudice',
        author: 'Jane Austen',
        genre: 'Romance',
        description: 'The story follows Elizabeth Bennet as she navigates issues of manners, upbringing, morality, and marriage.',
        rating: 4.4,
        pageCount: 279,
        isRead: true,
        coverColor: '#ec4899',
    },
    {
        title: 'Meditations',
        author: 'Marcus Aurelius',
        genre: 'Philosophy',
        description: 'A series of personal writings by the Roman Emperor, offering his notes on Stoic philosophy.',
        rating: 4.3,
        pageCount: 254,
        isRead: false,
        coverColor: '#a855f7',
    },
    {
        title: 'Clean Code',
        author: 'Robert C. Martin',
        genre: 'Technology',
        description: 'A handbook of agile software craftsmanship that teaches the art of writing clean, maintainable code.',
        rating: 4.5,
        pageCount: 464,
        isRead: true,
        coverColor: '#14b8a6',
    },
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        await Book.deleteMany({});
        console.log('Cleared existing books');

        await Book.insertMany(sampleBooks);
        console.log(`Seeded ${sampleBooks.length} books`);

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDB();
