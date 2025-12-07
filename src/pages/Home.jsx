import React from 'react'
import { products } from '../data/ProductData'
import ProductCart from '../components/ProductCart'


function Home() {
  return (
    <div className='container mx-auto p-4 md:p-8'>
      <div className="mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          En Yeni Teknolojiler
        </h1>
        <p className="text-gray-500">
          İhtiyacınız olan her şey TechShop güvencesiyle kapınızda.
        </p>
      </div>
      
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
        {products.map((i) => (
          <ProductCart key={i.id} product={i}/>
        ))}
      </div>

    </div>
  )
}

export default Home