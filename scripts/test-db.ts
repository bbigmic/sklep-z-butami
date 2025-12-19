import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function testDatabase() {
  try {
    console.log('🔍 Testowanie połączenia z bazą danych...\n')

    // Test 1: Połączenie
    await prisma.$connect()
    console.log('✅ Połączenie z bazą danych działa\n')

    // Test 2: Sprawdź użytkowników
    const users = await prisma.user.findMany()
    console.log(`📊 Znaleziono ${users.length} użytkowników:`)
    users.forEach(user => {
      console.log(`   - ${user.email} (${user.role}) - ${user.name || 'Brak nazwy'}`)
    })
    console.log()

    // Test 3: Sprawdź produkty
    const products = await prisma.product.findMany()
    console.log(`📦 Znaleziono ${products.length} produktów:`)
    products.forEach(product => {
      console.log(`   - ${product.name} - ${product.price} zł`)
    })
    console.log()

    // Test 4: Sprawdź zamówienia
    const orders = await prisma.order.findMany()
    console.log(`🛒 Znaleziono ${orders.length} zamówień\n`)

    // Test 5: Sprawdź admina
    const admin = await prisma.user.findFirst({
      where: { role: 'ADMIN' }
    })
    
    if (admin) {
      console.log(`👤 Administrator znaleziony:`)
      console.log(`   Email: ${admin.email}`)
      console.log(`   Rola: ${admin.role}`)
      console.log(`   ID: ${admin.id}`)
    } else {
      console.log('❌ Nie znaleziono administratora!')
    }

  } catch (error) {
    console.error('❌ Błąd:', error)
    if (error instanceof Error) {
      console.error('   Message:', error.message)
    }
  } finally {
    await prisma.$disconnect()
  }
}

testDatabase()

