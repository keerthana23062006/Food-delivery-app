import { useContext } from 'react'
import './PlaceOrder.css'
import { Link } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'

const PlaceOrder = () => {
  const { cartItems, food_list } = useContext(StoreContext)
  const cartProducts = food_list.filter((item) => cartItems[item._id] > 0)
  const subtotal = cartProducts.reduce((total, item) => total + item.price * cartItems[item._id], 0)
  const deliveryFee = subtotal > 0 ? 2 : 0

  return (
    <div className='place-order'>
      <div className='delivery-info'>
        <div className='place-order-heading'>
          <h1>Delivery information</h1>
          <Link to='/cart' className='back-to-cart'>Back to cart</Link>
        </div>
        <form className='delivery-form' id='delivery-form'>
          <div className='form-row'><input type='text' placeholder='First name' required /><input type='text' placeholder='Last name' required /></div>
          <input type='email' placeholder='Email address' required />
          <input type='text' placeholder='Street address' required />
          <div className='form-row'><input type='text' placeholder='City' required /><input type='text' placeholder='State' required /></div>
          <div className='form-row'><input type='text' placeholder='Postcode' required /><input type='tel' placeholder='Phone number' required /></div>
        </form>
      </div>

      <div className='order-summary'>
        <h2>Order summary</h2>
        <div className='summary-row'><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
        <div className='summary-row'><span>Delivery fee</span><span>${deliveryFee.toFixed(2)}</span></div>
        <hr />
        <div className='summary-row summary-total'><b>Total</b><b>${(subtotal + deliveryFee).toFixed(2)}</b></div>
        <button className='place-order-button' type='submit' form='delivery-form'>Place order</button>
      </div>
    </div>
  )
}

export default PlaceOrder
