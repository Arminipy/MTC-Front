import styles from "@/styles/usps.module.css";
import { IconRosetteDiscountCheckFilled, IconHeadphonesFilled, IconCreditCardFilled, IconTruckFilled } from "@tabler/icons-react";


export function Usps( ){
    return(
      <div className={styles.main}>
        <div className={styles.item}>
          <IconRosetteDiscountCheckFilled size={48} color="#fff"/> 
          <p>تضمین کیفیت</p>
        </div>
        <div className={styles.item}>
          <IconHeadphonesFilled size={48} color="#fff"/>
          <p>پشتیبانی خرید</p>
        </div>
        <div className={styles.item}>
          <IconCreditCardFilled size={48} color="#fff"/>
          <p>پرداخت دو مرحله ای</p>
        </div>
        <div className={styles.item}>
          <IconTruckFilled size={48} color="#fff"/>
          <p>ارسال اختصاصی</p>
        </div>
      </div>
    )
}
