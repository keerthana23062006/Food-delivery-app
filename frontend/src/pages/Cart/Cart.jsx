import { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { Link } from 'react-router-dom'

const Cart = () => {
  const { cartItems, food_list, removeFromCart } = useContext(StoreContext)
  const cartProducts = food_list.filter((item) => cartItems[item._id] > 0)
  const subtotal = cartProducts.reduce((total, item) => total + item.price * cartItems[item._id], 0)
  const deliveryFee = subtotal > 0 ? 2 : 0
  const total = subtotal + deliveryFee

  return (
    <div className='cart'>
      <div className='cart-header'>
        <h1>Your cart</h1>
        <Link to='/' className='cart-exit' aria-label='Exit cart and return to home'>×</Link>
      </div>
      <div className='cart-items'>
        <div className='cart-items-title'>
          <p>Item</p><p>Title</p><p>Price</p><p>Quantity</p><p>Total</p><p aria-label='Remove item'></p>
        </div>
        {cartProducts.length === 0 ? (
          <div className='cart-empty'>
            <h2>Your cart is empty</h2>
            <p>Add something delicious from the menu to get started.</p>
            <Link to='/' className='cart-empty-button'>Browse menu</Link>
          </div>
        ) : cartProducts.map((item) => (
          <div className='cart-items-title cart-items-item' key={item._id}>
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
            <p>${item.price.toFixed(2)}</p>
            <p>{cartItems[item._id]}</p>
            <p>${(item.price * cartItems[item._id]).toFixed(2)}</p>
            <button className='cart-remove' type='button' onClick={() => removeFromCart(item._id)} aria-label={`Remove one ${item.name}`}>×</button>
          </div>
        ))}
      </div>

      {cartProducts.length > 0 && (
        <div className='cart-bottom'>
          <div className='cart-total'>
            <h2>Cart totals</h2>
            <div className='cart-total-row'><p>Subtotal</p><p>${subtotal.toFixed(2)}</p></div>
            <hr />
            <div className='cart-total-row'><p>Delivery fee</p><p>${deliveryFee.toFixed(2)}</p></div>
            <hr />
            <div className='cart-total-row cart-total-grand'><b>Total</b><b>${total.toFixed(2)}</b></div>
            <Link to='/placeorder' className='cart-checkout'>Proceed to checkout</Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
