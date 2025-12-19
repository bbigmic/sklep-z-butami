import { Navbar } from '@/components/Navbar'
import { ProductCard } from '@/components/ProductCard'
import { prisma } from '@/lib/prisma'

async function getProducts() {
  try {
    const products = await prisma.product.findMany({
      take: 12,
      orderBy: { createdAt: 'desc' },
    })
    return products
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

export default async function Home() {
  const products = await getProducts()

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Najlepsze Buty w Mieście
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Odkryj naszą kolekcję wysokiej jakości butów
          </p>
          <a
            href="#produkty"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition inline-block"
          >
            Zobacz Kolekcję
          </a>
        </div>
      </section>

      {/* Products Section */}
      <section id="produkty" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Nasze Produkty
          </h2>
          
          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg mb-4">
                Brak produktów w sklepie
              </p>
              <p className="text-gray-500">
                Zaloguj się jako administrator, aby dodać produkty
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  description={product.description}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 ButyShop. Wszystkie prawa zastrzeżone.
          </p>
        </div>
      </footer>
    </div>
  )
}

