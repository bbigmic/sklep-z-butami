import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const email = process.argv[2]
  const password = process.argv[3]
  const name = process.argv[4] || 'Administrator'

  if (!email || !password) {
    console.error('Użycie: npm run create-admin <email> <password> [name]')
    process.exit(1)
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  try {
    const user = await prisma.user.upsert({
      where: { email },
      update: {
        role: 'ADMIN',
        password: hashedPassword,
        name,
      },
      create: {
        email,
        password: hashedPassword,
        name,
        role: 'ADMIN',
      },
    })

    console.log(`✅ Administrator utworzony/zaktualizowany:`)
    console.log(`   Email: ${user.email}`)
    console.log(`   Rola: ${user.role}`)
  } catch (error) {
    console.error('❌ Błąd podczas tworzenia administratora:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

main()

