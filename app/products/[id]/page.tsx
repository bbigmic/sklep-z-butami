import { prisma } from '@/lib/prisma'
import { Navbar } from '@/components/Navbar'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { ShoppingBag } from 'lucide-react'

async function getProduct(id: string) {
  try {
    return await prisma.product.findUnique({
      where: { id },
    })
  } catch (error) {
    return null
  }
}

export default async function ProductPage({
  params,
}: {
  params: { id: string }
}) {
  const product = await getProduct(params.id)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-12">
            {/* Image */}
            <div className="relative w-full h-96 bg-gray-200 rounded-lg overflow-hidden">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ShoppingBag className="h-24 w-24 text-gray-400" />
                </div>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              {product.description && (
                <p className="text-gray-600 mb-6 text-lg">
                  {product.description}
                </p>
              )}

              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <span className="text-4xl font-bold text-blue-600">
                    {product.price.toFixed(2)} zł
                  </span>
                </div>

                {product.category && (
                  <div>
                    <span className="text-sm text-gray-500">Kategoria: </span>
                    <span className="text-sm font-medium text-gray-900">
                      {product.category}
                    </span>
                  </div>
                )}

                {product.size && (
                  <div>
                    <span className="text-sm text-gray-500">Rozmiar: </span>
                    <span className="text-sm font-medium text-gray-900">
                      {product.size}
                    </span>
                  </div>
                )}

                {product.color && (
                  <div>
                    <span className="text-sm text-gray-500">Kolor: </span>
                    <span className="text-sm font-medium text-gray-900">
                      {product.color}
                    </span>
                  </div>
                )}

                <div>
                  <span className="text-sm text-gray-500">Stan magazynowy: </span>
                  <span
                    className={`text-sm font-medium ${
                      product.stock > 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {product.stock > 0 ? `${product.stock} szt.` : 'Brak w magazynie'}
                  </span>
                </div>
              </div>

              <button
                disabled={product.stock === 0}
                className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition ${
                  product.stock > 0
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
              >
                {product.stock > 0 ? 'Dodaj do koszyka' : 'Produkt niedostępny'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

