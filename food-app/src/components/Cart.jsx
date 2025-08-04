import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ItemCards from "./ItemCards"
import { clearCart } from '../utilis/CartSlice'

const Cart = () => {

  const cartItemss = useSelector((store)=> store.cart.items)
  const dispatch = useDispatch();

  const handleClearCart = ()=>{
  dispatch(clearCart())
  }
  return (
    <div className='text-center mt-5'>
      <h1 className='font-bold text-2xl'>Cart</h1>
      <div className='w-6/12 m-auto'>
        <button className='bg-black text-white rounded px-2 py-1 mt-4 font-bold'
        onClick={handleClearCart}
        >Clear Cart</button>
       <div className='mt-10'> {cartItemss.length === 0 && <h2>Your Cart is empty. Add items to the Cart</h2>}</div>
        <ItemCards items={cartItemss} />
      </div>
    </div>
  )
}

export default Cart
