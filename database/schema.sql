-- Schema SQL dla platformy do sprzedaży butów
-- PostgreSQL Database Schema

-- Usuń tabele jeśli istnieją (w kolejności zależności)
DROP TABLE IF EXISTS "OrderItem" CASCADE;
DROP TABLE IF EXISTS "Order" CASCADE;
DROP TABLE IF EXISTS "Product" CASCADE;
DROP TABLE IF EXISTS "User" CASCADE;

-- Tabela użytkowników
CREATE TABLE "User" (
    "id" VARCHAR(255) PRIMARY KEY,
    "email" VARCHAR(255) NOT NULL UNIQUE,
    "password" VARCHAR(255) NOT NULL,
    "name" VARCHAR(255),
    "role" VARCHAR(50) NOT NULL DEFAULT 'USER',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabela produktów
CREATE TABLE "Product" (
    "id" VARCHAR(255) PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "price" DOUBLE PRECISION NOT NULL,
    "image" VARCHAR(500),
    "category" VARCHAR(255),
    "size" VARCHAR(50),
    "color" VARCHAR(50),
    "stock" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabela zamówień
CREATE TABLE "Order" (
    "id" VARCHAR(255) PRIMARY KEY,
    "userId" VARCHAR(255) NOT NULL,
    "status" VARCHAR(50) NOT NULL DEFAULT 'PENDING',
    "total" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Order_userId_fkey" FOREIGN KEY ("userId") 
        REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- Tabela pozycji zamówienia
CREATE TABLE "OrderItem" (
    "id" VARCHAR(255) PRIMARY KEY,
    "orderId" VARCHAR(255) NOT NULL,
    "productId" VARCHAR(255) NOT NULL,
    "quantity" INTEGER NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "OrderItem_orderId_fkey" FOREIGN KEY ("orderId") 
        REFERENCES "Order"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "OrderItem_productId_fkey" FOREIGN KEY ("productId") 
        REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- Indeksy dla lepszej wydajności
CREATE INDEX "User_email_idx" ON "User"("email");
CREATE INDEX "Product_category_idx" ON "Product"("category");
CREATE INDEX "Order_userId_idx" ON "Order"("userId");
CREATE INDEX "Order_status_idx" ON "Order"("status");
CREATE INDEX "OrderItem_orderId_idx" ON "OrderItem"("orderId");
CREATE INDEX "OrderItem_productId_idx" ON "OrderItem"("productId");

-- Funkcja do automatycznej aktualizacji updatedAt
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW."updatedAt" = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggery do automatycznej aktualizacji updatedAt
CREATE TRIGGER update_user_updated_at BEFORE UPDATE ON "User"
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_product_updated_at BEFORE UPDATE ON "Product"
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_order_updated_at BEFORE UPDATE ON "Order"
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Komentarze do tabel
COMMENT ON TABLE "User" IS 'Tabela użytkowników systemu';
COMMENT ON TABLE "Product" IS 'Tabela produktów (butów)';
COMMENT ON TABLE "Order" IS 'Tabela zamówień';
COMMENT ON TABLE "OrderItem" IS 'Tabela pozycji w zamówieniach';

-- Komentarze do kolumn
COMMENT ON COLUMN "User"."role" IS 'Rola użytkownika: USER lub ADMIN';
COMMENT ON COLUMN "Order"."status" IS 'Status zamówienia: PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED';

