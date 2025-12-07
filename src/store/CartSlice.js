import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const initialState = {
    cartItems: [], //sepetteki ürünleri tutmak için
    totalQuantity: 0, //Sepetteki toplam ürün sayisi
    totalPrice: 0 //sepetin toplam tutarı
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    //Sepete ürün ekleme 
    reducers: {   
        addToCart: (state, action) => {
            const newItem = action.payload;
            //ürün sepette var mı kontrol edelim
            const existingItem = state.cartItems.find(item => item.id === newItem.id);
            if(existingItem)
            {
                //Eger o ürün sepette varsa miktarını 1 artırıp fiyatını ürün fiyatı kadar artırıyoruz
                existingItem.quantity++;
                existingItem.totalPrice += newItem.price;
            }
            //yoksa yeni ürün olarak listeye ekle
            else
            {
                state.cartItems.push({
                    id: newItem.id,
                    name: newItem.name,
                    price: newItem.price,
                    image: newItem.image,
                    quantity: 1,
                    totalPrice: newItem.price
                });
            }

            //genel toplamları güncelleyelim
            state.totalQuantity++;
            state.totalPrice += newItem.price;

            //ürünün sepete eklendiğini bildirelim
            toast.success(`${newItem.name} Sepete Eklendi`);

        },
        //sepeti temizleyeilm
        clearCart: (state) => {
            state.cartItems = [];
            state.totalQuantity = 0;
            state.totalPrice = 0;
            toast.success('Sepet temizlendi')
        },
        decreaseItem: (state, action) => {
            const existingItem = state.cartItems.find(item => item.id === action.payload);
            if(existingItem.quantity === 1)
            {
                state.cartItems = state.cartItems.filter(item => item.id !== action.payload);
                state.totalQuantity--;
                state.totalPrice -= existingItem.price;
            }
            else
            {
                existingItem.quantity--;
                existingItem.totalPrice -= existingItem.price;
                state.totalQuantity--;
                state.totalPrice -= existingItem.price;

            }
        },
        removeFromCart: (state, action) => {
        const id = action.payload;
        const existingItem = state.cartItems.find(item => item.id === id);

        if(existingItem) {
            state.cartItems = state.cartItems.filter(item => item.id !== id);
            state.totalQuantity -= existingItem.quantity;
            state.totalPrice -= existingItem.totalPrice;
            toast.error(`${existingItem.name} sepetten çıkarıldı`);
        }
        },
    },
});

export const { addToCart, clearCart, removeFromCart, decreaseItem } = cartSlice.actions;
export default cartSlice.reducer;