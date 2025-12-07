import React, { useEffect, useState } from 'react'
import { FaShoppingCart, FaStore } from 'react-icons/fa';
import { FiShoppingCart } from 'react-icons/fi';
import { MdFavorite, MdFavoriteBorder } from 'react-icons/md';
import { useSelector } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Navbar() {
    //reduxtan toplam ürün sayısını çekelim
    const { totalQuantity } = useSelector((state) => state.cart);

    const [isFavOpen, setIsFavOpen] = useState(false);
    const [isShopOpen, setIsShopOpen] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if(location.pathname.includes('cart'))
        {
            setIsShopOpen(true);
        }
        else
        {
            setIsShopOpen(false);
        }
        
    })
    useEffect(() => {
        if(location.pathname.includes('favorite'))
        {
            setIsFavOpen(true);
        }
        else
        {
            setIsFavOpen(false)

        }
    })

    const handleCart = () => {
        if(isShopOpen)
        {
            setIsShopOpen(false);
            navigate('/');
        }
        else
        {
            setIsShopOpen(true);
            navigate('/cart')

        }
    }
    
    const handleFavorite = () =>{
        if(isFavOpen)
        {
            setIsFavOpen(false);
            navigate('/');
        }
        else
        {
            setIsFavOpen(true);
            navigate('/favorite')
        }
    }
  return (
    <nav className='bg-white shadow -md py-4 px-6 sticky top-0 z-50'>
        <div className='container mx-auto flex justify-between items-center'>
            {/* logo */}
            <Link to='/' className='text-2xl font-bold text-blue-600 flex items-center gap-2'>
            <FaStore /> TechShop
            </Link>
            <div className="flex items-center gap-6">
          <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition">
            Ana Sayfa
          </Link>
          <Link to='/favorite' onClick={handleFavorite}>
            {isFavOpen ? <MdFavorite className='text-2xl text-blue-600'/> : <MdFavorite className='text-2xl text-gray-600 hover:text-blue-600'/> } 
          </Link>
          <Link to="/cart" className="relative group" onClick={handleCart}>
            {isShopOpen ? <FaShoppingCart className="text-2xl text-blue-600 group-hover:text-blue-600 transition" /> : <FaShoppingCart className="text-2xl text-gray-700 group-hover:text-blue-600 transition" />}
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                {totalQuantity}
              </span>
            )}
          </Link>
        </div>

        </div>
    </nav>
  )
}

export default Navbar