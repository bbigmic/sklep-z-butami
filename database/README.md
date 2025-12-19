# Baza danych - Instrukcje

## Instalacja schematu

### Metoda 1: Użycie pliku SQL bezpośrednio

```bash
# Połącz się z bazą danych PostgreSQL
psql -h localhost -U username -d database_name -f schema.sql

# Lub jeśli używasz connection string:
psql "postgresql://user:password@localhost:5432/dbname" -f schema.sql
```

### Metoda 2: Użycie Prisma Migrate (Zalecane)

```bash
# Utwórz migrację
npx prisma migrate dev --name init

# Dla produkcji
npx prisma migrate deploy
```

### Metoda 3: Przez narzędzie graficzne

1. Otwórz pgAdmin, DBeaver lub inne narzędzie do zarządzania PostgreSQL
2. Połącz się z bazą danych
3. Otwórz plik `schema.sql`
4. Wykonaj skrypt

## Struktura tabel

### User (Użytkownicy)
- `id` - Unikalny identyfikator (CUID)
- `email` - Email użytkownika (UNIQUE)
- `password` - Zahashowane hasło
- `name` - Imię i nazwisko (opcjonalne)
- `role` - Rola: "USER" lub "ADMIN" (domyślnie "USER")
- `createdAt` - Data utworzenia
- `updatedAt` - Data ostatniej aktualizacji

### Product (Produkty)
- `id` - Unikalny identyfikator (CUID)
- `name` - Nazwa produktu
- `description` - Opis produktu (opcjonalne)
- `price` - Cena produktu
- `image` - URL do obrazu (opcjonalne)
- `category` - Kategoria produktu (opcjonalne)
- `size` - Rozmiar (opcjonalne)
- `color` - Kolor (opcjonalne)
- `stock` - Stan magazynowy (domyślnie 0)
- `createdAt` - Data utworzenia
- `updatedAt` - Data ostatniej aktualizacji

### Order (Zamówienia)
- `id` - Unikalny identyfikator (CUID)
- `userId` - ID użytkownika (FK do User)
- `status` - Status zamówienia: "PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED" (domyślnie "PENDING")
- `total` - Całkowita wartość zamówienia
- `createdAt` - Data utworzenia
- `updatedAt` - Data ostatniej aktualizacji

### OrderItem (Pozycje zamówienia)
- `id` - Unikalny identyfikator (CUID)
- `orderId` - ID zamówienia (FK do Order, CASCADE DELETE)
- `productId` - ID produktu (FK do Product)
- `quantity` - Ilość
- `price` - Cena jednostkowa w momencie zamówienia
- `createdAt` - Data utworzenia

## Funkcje i triggery

Skrypt automatycznie tworzy:
- Funkcję `update_updated_at_column()` - automatycznie aktualizuje pole `updatedAt`
- Triggery na tabelach User, Product, Order - automatyczna aktualizacja `updatedAt` przy modyfikacji

## Indeksy

Dla lepszej wydajności utworzone są indeksy na:
- `User.email` - szybkie wyszukiwanie użytkowników po emailu
- `Product.category` - filtrowanie produktów po kategorii
- `Order.userId` - szybkie pobieranie zamówień użytkownika
- `Order.status` - filtrowanie zamówień po statusie
- `OrderItem.orderId` - szybkie pobieranie pozycji zamówienia
- `OrderItem.productId` - szybkie pobieranie zamówień produktu

## Uwagi

- Wszystkie tabele używają nazw w cudzysłowach, aby zachować zgodność z Prisma
- Pola `id` używają typu VARCHAR(255) dla CUID
- Pola daty używają TIMESTAMP(3) dla milisekund
- Foreign keys mają odpowiednie akcje ON DELETE i ON UPDATE

