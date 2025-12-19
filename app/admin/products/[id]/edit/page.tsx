import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { EditProductForm } from '@/components/EditProductForm'

async function getProduct(id: string) {
  try {
    return await prisma.product.findUnique({
      where: { id },
    })
  } catch (error) {
    return null
  }
}

export default async function EditProductPage({
  params,
}: {
  params: { id: string }
}) {
  const product = await getProduct(params.id)

  if (!product) {
    notFound()
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Edytuj Produkt</h1>
      <EditProductForm product={product} />
    </div>
  )
}

