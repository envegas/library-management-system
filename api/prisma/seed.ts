
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // Create or update the four genres
  const genres = [
    {
      name: 'Fiction',
      description: 'Imaginative stories and literary works.',
    },
    {
      name: 'Science',
      description: 'Books about scientific discoveries and principles.',
    },
    {
      name: 'Technology',
      description: 'Books about computing and modern technology.',
    },
    {
      name: 'History',
      description: 'Books about historical events and people.',
    },
  ];

  for (const genre of genres) {
    await prisma.genre.upsert({
      where: { name: genre.name },
      update: { description: genre.description },
      create: genre,
    });
  }

  // Retrieve the created genres
  const allGenres = await prisma.genre.findMany();

  const genreMap = new Map(
    allGenres.map((genre) => [genre.name, genre.id]),
  );

  // Prepare 15 books
  const books = [
    {
      title: 'Things Fall Apart',
      author: 'Chinua Achebe',
      isbn: '9780385474542',
      description: 'A novel about Igbo society and colonialism.',
      genre: 'Fiction',
    },
    {
      title: 'Half of a Yellow Sun',
      author: 'Chimamanda Ngozi Adichie',
      isbn: '9781400095209',
      description: 'A novel set during the Nigerian Civil War.',
      genre: 'Fiction',
    },
    {
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      isbn: '9780743273565',
      description: 'A novel exploring wealth and the American Dream.',
      genre: 'Fiction',
    },
    {
      title: '1984',
      author: 'George Orwell',
      isbn: '9780451524935',
      description: 'A dystopian novel about surveillance and control.',
      genre: 'Fiction',
    },
    {
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      isbn: '9780061120084',
      description: 'A novel exploring justice and racial inequality.',
      genre: 'Fiction',
    },
    {
      title: 'A Brief History of Time',
      author: 'Stephen Hawking',
      isbn: '9780553380163',
      description: 'An introduction to cosmology and the universe.',
      genre: 'Science',
    },
    {
      title: 'The Selfish Gene',
      author: 'Richard Dawkins',
      isbn: '9780198788607',
      description: 'An exploration of evolution and gene-centered selection.',
      genre: 'Science',
    },
    {
      title: 'Cosmos',
      author: 'Carl Sagan',
      isbn: '9780345539434',
      description: 'A journey through astronomy and scientific discovery.',
      genre: 'Science',
    },
    {
      title: 'The Gene',
      author: 'Siddhartha Mukherjee',
      isbn: '9781476733500',
      description: 'A history of genetics and human heredity.',
      genre: 'Science',
    },
    {
      title: 'Silent Spring',
      author: 'Rachel Carson',
      isbn: '9780618249060',
      description: 'A book about environmental science and pesticides.',
      genre: 'Science',
    },
    {
      title: 'Clean Code',
      author: 'Robert C. Martin',
      isbn: '9780132350884',
      description: 'Principles for writing maintainable software.',
      genre: 'Technology',
    },
    {
      title: 'The Pragmatic Programmer',
      author: 'David Thomas and Andrew Hunt',
      isbn: '9780135957059',
      description: 'Practical approaches to software development.',
      genre: 'Technology',
    },
    {
      title: 'Code',
      author: 'Charles Petzold',
      isbn: '9780735611313',
      description: 'An introduction to how computers work.',
      genre: 'Technology',
    },
    {
      title: 'Sapiens',
      author: 'Yuval Noah Harari',
      isbn: '9780062316097',
      description: 'A history of humankind.',
      genre: 'History',
    },
    {
      title: 'The Diary of a Young Girl',
      author: 'Anne Frank',
      isbn: '9780307594006',
      description: 'The diary of a Jewish girl during World War II.',
      genre: 'History',
    },
  ];

  // Insert or update books using ISBN as the unique identifier
  for (const book of books) {
    const genreId = genreMap.get(book.genre);

    if (genreId === undefined) {
      throw new Error(`Genre not found: ${book.genre}`);
    }

    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {
        title: book.title,
        author: book.author,
        description: book.description,
        genreId,
      },
      create: {
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        description: book.description,
        genreId,
      },
    });
  }

  console.log('Database seeding completed!');
  console.log(`Genres created or updated: ${genres.length}`);
  console.log(`Books created or updated: ${books.length}`);
}

main()
  .catch((error) => {
    console.error('Seeding failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
