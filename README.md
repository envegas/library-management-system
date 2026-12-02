Library Management System

A library management system built with NestJS, TypeScript, Prisma ORM, and PostgreSQL.

## Schema Decisions

### Database Choice

PostgreSQL was selected as the relational database for the Library Management System because it supports structured data, foreign key constraints, and reliable relationships between entities.

### User Model

The `User` model represents registered users of the library system. It contains fields for the user's name, email, password, and role.

The `Role` enum defines two user categories:

- `PATRON`: A regular library user.
- `LIBRARIAN`: A library administrator or staff member.

### Genre and Book Relationship

The system uses separate `Genre` and `Book` models rather than embedding genre information directly inside each book record.

The `Genre` model stores reusable genre information, while the `Book` model contains a `genreId` field that references the corresponding genre.

The relationship is implemented using Prisma's `@relation` attribute:

- `genreId` is the foreign key in the `Book` model.
- `genre` establishes the relationship with the `Genre` model.
- `books` in the `Genre` model represents the collection of books belonging to that genre.

### Why a Separate Genre Model?

This approach was selected for several reasons:

1. **Avoiding duplication:** Genre names are stored once rather than repeated in every book record.
2. **Data consistency:** A foreign key ensures that books reference valid genres.
3. **Maintainability:** Genres can be updated independently without modifying individual book records.
4. **Scalability:** New genres and books can be added without changing the database structure.

### Database Seeding

The database was seeded with:

- 4 genres: Fiction, Science, Technology, and History.
- 15 sample books distributed across the four genres.

Each book is linked to its corresponding genre through the `genreId` foreign key.

The seed script uses Prisma's `upsert()` operation to prevent duplicate records when executed repeatedly.
