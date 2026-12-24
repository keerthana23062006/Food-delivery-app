import React, { useContext } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addtocart, removeFromCart } = useContext(StoreContext)
  const itemCount = cartItems[id] || 0

  return (
    <div className='food-item'>
      <div className='food-item-img-container'>
        <img className='food-item-image' src={image} alt={name} />
        {!itemCount ? (
          <img className='add' onClick={() => addtocart(id)} src={assets.add_icon_white} alt={`Add ${name} to cart`} />
        ) : (
          <div className='food-item-counter'>
            <img onClick={() => removeFromCart(id)} src={assets.remove_icon_red} alt={`Remove ${name}`} />
            <p>{itemCount}</p>
            <img onClick={() => addtocart(id)} src={assets.add_icon_green} alt={`Add another ${name}`} />
          </div>
        )}
      </div>
      <div className='food-item-info'>
        <div className='food-item-name-rating'>
          <p>{name}</p>
          <img src={assets.rating_starts} alt='' />
        </div>
        <p className='food-item-desc'>{description}</p>
        <p className='food-item-price'>${price}</p>
      </div>
    </div>
  )
}

export default FoodItem
