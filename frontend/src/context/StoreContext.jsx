/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";

export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {
    const [cartItems,setCartItems] = useState({});
    const addtocart = (itemId) => {
        if (!cartItems[itemId]) {
            setCartItems((prev)=>({...prev,[itemId]:1}))
        }
        else{
            setCartItems((prev)=> ({...prev,[itemId]:prev[itemId]+1}))
        }
    }

    const removeFromCart = (itemId) => {
        setCartItems((prev)=> {
            const nextCount = (prev[itemId] || 0) - 1;
            if (nextCount <= 0) {
                const nextCart = { ...prev };
                delete nextCart[itemId];
                return nextCart;
            }
            return { ...prev, [itemId]: nextCount };
        })
    }

    useEffect(()=>{
        console.log(cartItems);
    },[cartItems])

    const contextValue = {

        food_list,
        cartItems,
        setCartItems,
        addtocart,
        removeFromCart
    }
    
    return (
        <StoreContext.Provider value={contextValue}>  
           {props.children}
        </StoreContext.Provider>
    )
}
export default StoreContextProvider;
