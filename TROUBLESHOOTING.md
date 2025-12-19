# Rozwiązywanie problemów

## Problem: Nie widzę produktów / Nie mogę wejść do panelu admina

### Krok 1: Sprawdź połączenie z bazą danych

Uruchom test połączenia:
```bash
npm run test-db
```

To pokaże:
- Czy połączenie działa
- Ile jest użytkowników i produktów
- Czy administrator istnieje

### Krok 2: Wygeneruj Prisma Client

Po zmianie schematu Prisma, zawsze wygeneruj klienta:
```bash
npx prisma generate
```

**Na Vercel:** To powinno się wykonać automatycznie przez `postinstall` script, ale sprawdź logi builda.

### Krok 3: Sprawdź mapowanie tabel

Upewnij się, że w `prisma/schema.prisma` każdy model ma `@@map()`:

```prisma
model User {
  // ... pola ...
  @@map("User")
}
```

### Krok 4: Sprawdź zmienne środowiskowe na Vercel

W panelu Vercel (Settings → Environment Variables) upewnij się, że masz:

1. **DATABASE_URL** - connection string do PostgreSQL
2. **NEXTAUTH_URL** - URL aplikacji (np. `https://twoja-app.vercel.app`)
3. **NEXTAUTH_SECRET** - bezpieczny klucz (wygeneruj: `openssl rand -base64 32`)

### Krok 5: Sprawdź dane w bazie

Połącz się z bazą danych i sprawdź:

```sql
-- Sprawdź użytkowników
SELECT id, email, role, name FROM "User";

-- Sprawdź produkty
SELECT id, name, price FROM "Product";

-- Sprawdź czy admin ma rolę "ADMIN" (dokładnie wielkimi literami)
SELECT email, role FROM "User" WHERE role = 'ADMIN';
```

**Ważne:** Rola musi być dokładnie `'ADMIN'` (wielkimi literami), nie `'admin'` ani `'Admin'`.

### Krok 6: Sprawdź sesję NextAuth

Dodaj tymczasowy log w `lib/auth.ts`:

```typescript
async session({ session, token }) {
  console.log('Session token:', token) // DEBUG
  if (session.user) {
    session.user.role = token.role as string
    session.user.id = token.id as string
  }
  console.log('Session user:', session.user) // DEBUG
  return session
}
```

### Krok 7: Wyczyść cache i przeładuj

1. Wyloguj się z aplikacji
2. Wyczyść cookies przeglądarki
3. Zaloguj się ponownie

### Krok 8: Sprawdź logi na Vercel

W panelu Vercel:
1. Przejdź do **Deployments**
2. Kliknij na najnowszy deployment
3. Sprawdź **Function Logs** i **Build Logs**
4. Szukaj błędów związanych z:
   - Prisma Client
   - Połączeniem z bazą danych
   - NextAuth

## Częste problemy

### Problem: "Prisma Client is not generated"

**Rozwiązanie:**
```bash
npx prisma generate
```

Na Vercel upewnij się, że `postinstall` script jest w `package.json`:
```json
"postinstall": "prisma generate"
```

### Problem: "Table does not exist"

**Rozwiązanie:**
1. Sprawdź czy tabele istnieją w bazie:
```sql
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public';
```

2. Jeśli nie ma tabel, uruchom `database/schema.sql`

3. Sprawdź mapowanie w `prisma/schema.prisma` - każdy model musi mieć `@@map()`

### Problem: "Cannot read property 'role' of undefined"

**Rozwiązanie:**
1. Sprawdź czy użytkownik jest zalogowany
2. Sprawdź czy `session.user` istnieje
3. Sprawdź czy `token.role` jest ustawione w callbacku JWT

### Problem: Rola nie jest rozpoznawana jako ADMIN

**Rozwiązanie:**
1. Sprawdź w bazie danych - rola musi być dokładnie `'ADMIN'`:
```sql
UPDATE "User" SET role = 'ADMIN' WHERE email = 'admin@example.com';
```

2. Wyloguj się i zaloguj ponownie (sesja JWT musi być odświeżona)

3. Sprawdź middleware - upewnij się, że porównuje `token?.role === 'ADMIN'`

## Testowanie lokalnie

1. Skopiuj `DATABASE_URL` z Vercel do lokalnego `.env`
2. Uruchom `npx prisma generate`
3. Uruchom `npm run test-db` - sprawdzi połączenie i dane
4. Uruchom `npm run dev` i przetestuj logowanie

## Kontakt

Jeśli problem nadal występuje, sprawdź:
- Logi builda na Vercel
- Logi funkcji na Vercel
- Console przeglądarki (F12)
- Network tab w DevTools

