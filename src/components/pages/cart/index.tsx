import Header from "@/components/common/header";
import { ButtonGlobal } from "@/components/ui/buttongl";
import { useCart } from "@/context/CartContext";
import style from "@/styles/cart.module.css"
import { IconBattery, IconShoppingCartFilled, IconTrash } from "@tabler/icons-react";
import Image from "next/image";
export function Cart(){
  const {state, dispatch} = useCart()
  return(
    <>
      <Header/>
      <div className={style.container}>
        <div className={style.cart}>
          <div className={style.icon}>
            <IconShoppingCartFilled size={75} color="#fff"/>
            <p>سبد خرید</p>
          </div>
          <div className={style.products}>
            {/* {state.items.length === 0 && <p>سبد خرید خالی است</p>} */}
            
              {state.items.map(item => (
              <div className={style.cartCard} key={item.id}>
                <div className={style.right}>
                    <Image src={"/apple.png"} alt={"NAN"} width={20} height={20} className={style.img}/>
                    <div className={style.counterDelete}>
                      <div className={style.counter}>

                      </div>
                      <div className={style.dltBtn}>
                        <ButtonGlobal onClick={() => dispatch({type: "Remove_From_Cart", payload:item.id || 0})}>
                          <IconTrash size={32} color="#fff"/>
                        </ButtonGlobal>
                      </div>
                    </div>
                </div>
                <div className={style.left}>
                    <div className={style.specs}>
                      <div className={style.items}>
                          {item.icon === "battery" && <IconBattery size={24}/>}
                          {item.icon === "tick" && <IconBattery size={24}/>}
                          <span>{item.txt}</span>
                      </div>
                     <div className={style.items}>
                          <p>عمر باطری : </p>
                          <span>{item.txt}</span>
                      </div>
                      <div className={style.items}>
                          <p>سایکل : </p>
                          <span>{item.chargeCycle}</span>
                      </div>
                      <div className={style.items}>
                          <p>بدنه : </p>
                          <span>{item.phoneBody}</span>
                      </div>
                      <div className={style.items}>
                          <p>نمایشگر : </p>
                          <span>{item.screen}</span>
                      </div>

                    </div>
                </div>
              </div>
            ))}
          </div>
          <div className={style.btns}>
            
          </div>
        </div>
      </div>
    </>
  )
}
