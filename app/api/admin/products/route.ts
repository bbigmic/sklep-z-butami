import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Brak uprawnień' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { name, description, price, category, size, color, stock, image } = body

    if (!name || !price) {
      return NextResponse.json(
        { error: 'Nazwa i cena są wymagane' },
        { status: 400 }
      )
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        category,
        size,
        color,
        stock: parseInt(stock) || 0,
        image,
      },
    })

    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json(
      { error: 'Wystąpił błąd podczas tworzenia produktu' },
      { status: 500 }
    )
  }
}

