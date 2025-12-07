import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, clearCart, decreaseItem, removeFromCart } from '../store/CartSlice';
import { FaArrowLeft, FaMinus, FaPlus, FaTrash } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Cart() {
  const dispatch = useDispatch();
  const { cartItems, totalPrice, totalQuantity } = useSelector((state) => state.cart);

  if(cartItems.length === 0)
  {
    return(
      <div>
        'Sepet boş'
      </div>
    )
  }
  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
         Sepetim <span className="text-sm font-normal text-gray-500">({totalQuantity} Ürün)</span>
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* SOL TARAF: ÜRÜN LİSTESİ */}
        <div className="flex-1 space-y-4">
            {cartItems?.map((item) => (
                <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                    
                    {/* Resim ve İsim */}
                    <div className="flex items-center gap-4">
                        <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-800">{item.name}</h3>
                            <p className="text-sm text-gray-500">Birim Fiyat: {item.price.toLocaleString()} ₺</p>
                        </div>
                    </div>

                    {/* Miktar Kontrolleri */}
                    <div className="flex items-center gap-3 bg-gray-100 px-3 py-1 rounded-lg">
                        <button 
                            onClick={() => dispatch(decreaseItem(item.id))}
                            className="w-6 h-6 flex items-center justify-center bg-white rounded-full shadow hover:text-red-500 transition"
                        >
                            <FaMinus size={10} />
                        </button>
                        <span className="font-bold w-4 text-center">{item.quantity}</span>
                        <button 
                            onClick={() => dispatch(addToCart(item))}
                            className="w-6 h-6 flex items-center justify-center bg-white rounded-full shadow hover:text-green-500 transition"
                        >
                            <FaPlus size={10} />
                        </button>
                    </div>

                    {/* Fiyat ve Silme */}
                    <div className="flex flex-col items-end gap-2">
                        <span className="font-bold text-lg text-blue-600">
                            {item.totalPrice.toLocaleString()} ₺
                        </span>
                        <button 
                            onClick={() => dispatch(removeFromCart(item.id))}
                            className="text-red-400 hover:text-red-600 transition" 
                            title="Ürünü Sil"
                        >
                            <FaTrash />
                        </button>
                    </div>
                </div>
            ))}

            <button 
                onClick={() => dispatch(clearCart())}
                className="text-red-500 text-sm hover:underline mt-4"
            >
                Sepeti Temizle
            </button>
        </div>

        {/* SAĞ TARAF: ÖZET KUTUSU */}
        <div className="lg:w-80 h-fit bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-lg font-bold mb-4 border-b pb-2">Sipariş Özeti</h2>
            
            <div className="flex justify-between mb-2 text-gray-600">
                <span>Ara Toplam</span>
                <span>{totalPrice.toLocaleString()} ₺</span>
            </div>
            <div className="flex justify-between mb-4 text-gray-600">
                <span>Kargo</span>
                <span className="text-green-600 font-bold">Bedava</span>
            </div>
            
            <div className="flex justify-between mb-6 text-xl font-bold text-gray-800 border-t pt-2">
                <span>Toplam</span>
                <span>{totalPrice.toLocaleString()} ₺</span>
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold transition active:scale-95 shadow-lg shadow-blue-500/30">
                Sepeti Onayla
            </button>
            
            <Link to="/" className="block text-center mt-4 text-sm text-gray-500 hover:text-blue-600 flex items-center justify-center gap-1">
                 <FaArrowLeft size={12}/> Alışverişe Devam Et
            </Link>
        </div>

      </div>
    </div>
  )
}

export default Cart