# Platforma do Sprzedaży Butów

Platforma e-commerce do sprzedaży butów zbudowana w Next.js 14 z TypeScript, zawierająca panel administracyjny, system autoryzacji i responsywny design.

## Funkcjonalności

### Dla Użytkowników
- Przeglądanie katalogu produktów
- Rejestracja i logowanie
- Responsywny design dla mobile/tablet/desktop

### Panel Administracyjny
- **Zarządzanie produktami**: Dodawanie, edycja i usuwanie produktów
- **Zarządzanie zamówieniami**: Przeglądanie wszystkich zamówień
- **Zarządzanie użytkownikami**: Lista wszystkich użytkowników

## Technologie

- **Next.js 14** (App Router)
- **TypeScript**
- **Prisma** (ORM)
- **NextAuth.js** (Autoryzacja)
- **Tailwind CSS** (Stylowanie)
- **PostgreSQL** (Baza danych - wymagana dla produkcji/Vercel)

## Instalacja

1. Zainstaluj zależności:
```bash
npm install
```

2. Skonfiguruj zmienne środowiskowe:
```bash
cp .env.example .env
```

Edytuj plik `.env` i ustaw:
```
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="twoj-secret-klucz-tutaj"
```

**Dla lokalnego rozwoju możesz użyć SQLite** (zmień provider w `prisma/schema.prisma` na `"sqlite"` i użyj `DATABASE_URL="file:./dev.db"`), ale **na Vercel musisz użyć PostgreSQL**.

3. Zainicjalizuj bazę danych:
```bash
npx prisma migrate dev --name init
npx prisma generate
```

4. Utwórz użytkownika administratora:
```bash
npm run create-admin admin@example.com haslo123 "Jan Kowalski"
```

Lub możesz to zrobić przez rejestrację, a następnie użyć tego skryptu, aby zmienić rolę użytkownika na ADMIN.

5. Uruchom serwer deweloperski:
```bash
npm run dev
```

Aplikacja będzie dostępna pod adresem [http://localhost:3000](http://localhost:3000)

## Struktura Projektu

```
├── app/
│   ├── admin/          # Panel administracyjny
│   ├── api/            # API routes
│   ├── login/          # Strona logowania
│   ├── register/       # Strona rejestracji
│   └── page.tsx        # Strona główna
├── components/         # Komponenty React
├── lib/                # Funkcje pomocnicze
├── prisma/             # Schema bazy danych
└── types/              # Definicje typów TypeScript
```

## Responsywność

Platforma jest w pełni responsywna i dostosowuje się do:
- **Mobile** (< 640px)
- **Tablet** (640px - 1024px)
- **Desktop** (> 1024px)

## Bezpieczeństwo

- Hasła są hashowane przy użyciu bcrypt
- Panel admina jest chroniony middleware
- Wszystkie API routes wymagają autoryzacji
- Walidacja danych po stronie serwera

## Deployment na Vercel

1. **Utwórz bazę danych PostgreSQL:**
   - W panelu Vercel: Storage → Create Database → Postgres
   - Lub użyj zewnętrznego providera (Neon, Supabase, Railway)

2. **Skonfiguruj zmienne środowiskowe w Vercel:**
   - `DATABASE_URL` - connection string do PostgreSQL
   - `NEXTAUTH_URL` - URL Twojej aplikacji (np. `https://twoja-app.vercel.app`)
   - `NEXTAUTH_SECRET` - wygeneruj bezpieczny klucz (np. `openssl rand -base64 32`)

3. **Wdróż aplikację:**
   - Połącz repozytorium z Vercel
   - Vercel automatycznie wykryje Next.js i uruchomi build
   - `postinstall` script automatycznie wygeneruje Prisma Client

4. **Uruchom migracje:**
   ```bash
   npx prisma migrate deploy
   ```
   Lub użyj Vercel CLI:
   ```bash
   vercel env pull
   npx prisma migrate deploy
   ```

## Licencja

MIT

