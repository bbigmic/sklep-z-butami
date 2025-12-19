-- Przykładowe dane do bazy danych
-- UWAGA: Przed użyciem tego pliku musisz wygenerować prawidłowe hash hasła!

-- Aby wygenerować hash hasła, użyj Node.js:
-- const bcrypt = require('bcryptjs');
-- const hash = await bcrypt.hash('haslo123', 10);
-- console.log(hash);
--
-- Lub użyj skryptu: npm run create-admin admin@example.com haslo123 "Administrator"

-- Hash dla hasła "haslo123" (wygenerowany przez bcrypt):
-- $2a$10$xX.GnsjIeprxECNw4Cg6nOMFWfxju0xx2HPRRXAkT.dAymjr9eP5G

-- Wstawienie użytkownika administratora
-- Email: admin@example.com
-- Hasło: haslo123
INSERT INTO "User" ("id", "email", "password", "name", "role", "createdAt", "updatedAt")
VALUES (
    'clx00000000000000000000001',
    'admin@example.com',
    '$2a$10$xX.GnsjIeprxECNw4Cg6nOMFWfxju0xx2HPRRXAkT.dAymjr9eP5G', -- haslo123
    'Administrator',
    'ADMIN',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
);

-- Wstawienie przykładowego użytkownika
-- Email: user@example.com
-- Hasło: haslo123
INSERT INTO "User" ("id", "email", "password", "name", "role", "createdAt", "updatedAt")
VALUES (
    'clx00000000000000000000002',
    'user@example.com',
    '$2a$10$xX.GnsjIeprxECNw4Cg6nOMFWfxju0xx2HPRRXAkT.dAymjr9eP5G', -- haslo123
    'Jan Kowalski',
    'USER',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
);

-- Wstawienie przykładowych produktów
INSERT INTO "Product" ("id", "name", "description", "price", "image", "category", "size", "color", "stock", "createdAt", "updatedAt")
VALUES
    (
        'clx00000000000000000000011',
        'Buty Nike Air Max',
        'Wygodne buty sportowe z technologią Air Max. Idealne do biegania i codziennego użytku.',
        299.99,
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
        'Buty sportowe',
        '42, 43, 44, 45',
        'Czarny',
        15,
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    ),
    (
        'clx00000000000000000000012',
        'Buty Adidas Ultraboost',
        'Najnowsza generacja butów Adidas z technologią Boost. Maksymalny komfort i amortyzacja.',
        449.99,
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800',
        'Buty sportowe',
        '40, 41, 42, 43, 44',
        'Biały',
        10,
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    ),
    (
        'clx00000000000000000000013',
        'Buty Salomon Speedcross',
        'Profesjonalne buty górskie z doskonałą przyczepnością. Idealne do trekkingu i wspinaczki.',
        599.99,
        'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=800',
        'Buty górskie',
        '41, 42, 43, 44, 45',
        'Czarny/Pomarańczowy',
        8,
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    ),
    (
        'clx00000000000000000000014',
        'Buty eleganckie Oxford',
        'Klasyczne buty eleganckie do garnituru. Wysokiej jakości skóra naturalna.',
        399.99,
        'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800',
        'Buty eleganckie',
        '40, 41, 42, 43, 44',
        'Czarny',
        12,
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    ),
    (
        'clx00000000000000000000015',
        'Buty Converse Chuck Taylor',
        'Ikoniczne buty Converse. Uniwersalny design, pasuje do każdego stylu.',
        199.99,
        'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800',
        'Buty casual',
        '38, 39, 40, 41, 42, 43, 44',
        'Biały',
        20,
        CURRENT_TIMESTAMP,
        CURRENT_TIMESTAMP
    );

-- Użycie tego pliku:
-- psql "postgresql://user:password@localhost:5432/dbname" -f seed.sql
--
-- Lub przez Prisma Studio:
-- npx prisma studio
--
-- Lub użyj skryptu do tworzenia użytkowników:
-- npm run create-admin admin@example.com haslo123 "Administrator"

