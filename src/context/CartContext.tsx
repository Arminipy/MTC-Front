"use client";


import { createContext, useContext, useReducer,ReactNode, act } from "react";
import { Icon } from "@tabler/icons-react";


type CartItem = {
  id: number;
  image?: string;
  discount?: string;
  grade?: string;
  icon: string;
  txt?: string;
  phoneFrame?: string;
  chargeCycle?: string;
  screen?: string;
  price?: string;
  iconSize?: number;
  iconColor? : string;
  spares?: string;
  phoneBody: string;
}

type CartState = {
items: CartItem[]
}
const initialState: CartState = {
  items: []
}

type Action = 
| {type: "ADD_TO_CART"; payload: CartItem} 
| {type: "Remove_From_Cart"; payload: number}

function cartReducer(state: CartState, action: Action): CartState{
  switch(action.type){
    case "ADD_TO_CART":
      return { items: [...state.items, action.payload]};
    case "Remove_From_Cart":
      return {items: state.items.filter(item => item.id !== action.payload)};
      default:
        return state
  }
}
  
const CartContext = createContext<{
  state: CartState,
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => {
    
  },
})

export const CartProvider = ({children}: {children:ReactNode}) =>{
  const [state, dispatch] = useReducer(cartReducer, initialState) ;
  return(
  <CartContext.Provider value={{state,dispatch}}>
    {children}
  </CartContext.Provider>
)}

export const useCart = () => useContext(CartContext)
