"use client";


import { Icon } from "@tabler/icons-react";
import Image from "next/image";
import styles from "@/styles/productCard.module.css"
import { ButtonGlobal } from "../ui/buttongl";
import { useCart } from "@/context/CartContext";

interface Product{
  id: number;
  image: string;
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

export function ProductCard({id, 
                             image,
                             discount,
                             grade,
                             icon,
                             txt,
                             phoneFrame,
                             chargeCycle,
                             screen,
                             price="200000000",
                             iconSize,
                             iconColor,
                             spares,
                             phoneBody
}:Product){
  const formatPrice = (price: string) : string => {
    const num = parseInt(price, 10)
    return num.toLocaleString("fa-IR")
  }
  
  const {dispatch} = useCart();

  console.log(dispatch)
  
  return(
    <div className={styles.card}>
      <div className={styles.rightside}>
        <div className={styles.img}>
           <Image src={image}
           width={140}
           height={140}
           alt="mobile-phone"/>
        </div>
        <div className={styles.rotation}>
          <p>برای مشاهده ویدیو کلیک کنید</p>
        </div>
      </div>
      <div className={styles.leftside}>
        <div className={styles.info}>
        <div className={styles.head}>
          {/* <TablerIcon size={iconSize} color={iconColor} /> */}
          <span className={styles.txt}>{txt}</span>
        </div>
        <div className={styles.specs}>
          {chargeCycle && 
          (<div className={styles.items}>
            <p>سایکل : </p>
            <span>{chargeCycle}</span>
          </div>)}
          {phoneFrame && (
            <div className={styles.items}>
              <p>فریم : </p>
              <span>{phoneFrame}</span>
            </div>
          )}
          {phoneBody && (
            <div className={styles.items}>
              <p>بدنه : </p>
              <span>{phoneBody}</span>
            </div>
          )}
          {screen && (
            <div className={styles.items}>
              <p>صفحه نمایش : </p>
              <span>{screen}</span>
            </div>
          )}
          {spares && (
            <div className={styles.items}>
              <p>قطعات : </p>
              <span>{spares}</span>
            </div>
          )}
          
        </div>
        <hr className={styles.line}/>
        <div className={styles.bottom}>
          <div className={styles.price}>
            <p> {formatPrice(price)} <span>تومان</span></p> 
          </div>
          <div className={styles.cartBtn}>
            <ButtonGlobal width={100} 
                      height={24} 
                      className={styles.addCartBtn} onClick={()=>
                        dispatch({
                          type: "ADD_TO_CART",
                          payload:{
                            id,
                            image,
                            txt,
                            phoneFrame,
                            chargeCycle,
                            screen,
                            price,
                            iconSize,
                            iconColor,
                            spares,
                            phoneBody,
                            icon
                          }
                        })
                      }>افزودن به سبد خرید </ButtonGlobal>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}
