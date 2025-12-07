import React from 'react'
import { FaCartPlus } from 'react-icons/fa';
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/CartSlice';

function ProductCart({ product }) {
    const dispatch = useDispatch();

    const handleAddToCart = () => {
        dispatch(addToCart(product))
    }
    
  return (
    <div className='bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col h-full'>
        <div className='h-48 overflow-hidden relative bg-gray-100'>
            <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-gray-600">
                {product.category}
            </div>
        </div>

        <div className='flex items-center justify-between mt-4 m-3'>
            <span className='text-xl font-bold text-blue-600'>
                {/* para birimini formatladık türk lirasına */}
                {product.price.toLocaleString('tr-TR')} ₺
            </span>
            <button 
                onClick={handleAddToCart}
                className="bg-blue-600 cursor-pointer hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors active:scale-95"
            >
                <FaCartPlus />Ekle
            </button>
        </div>

    </div>
  )
}

export default ProductCart