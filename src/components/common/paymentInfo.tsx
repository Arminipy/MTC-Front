import styles from "@/styles/paymentInfo.module.css"
import Image from "next/image"
import { ButtonGlobal } from "../ui/buttongl"

export function PaymentInfo(){
  return(
    <div className={styles.main}>
      <div className={styles.sign}>
        <Image src="/sign.png" alt="sign" width={48} height={22}/>
      </div>
      <div className={styles.infocard}>
          <div className={styles.head}>
            <p>درگاه پرداخت امن <span>Escrow</span></p>
          </div>
          <div className={styles.body}>
              <div className={styles.rightsec}>
                <p>
                  با خرید گوشی های کار کرده از موبایل ترید سنتر، ابتدا دستگاه را درب منزل دریافت نمایید. از سلامت، اصالات و تطابق اطلاعات دستگاه تا 24 ساعت اطمینان حاصل نمایید و پس از تایید شما، پرداخت به صورت اوتوماتیک  برای ما صورت میگیرد.
                </p>
              </div>
              <div className={styles.leftsec}>
                <Image src="/Escrow.png" alt="illustration" width={150} height={100}/>
              </div>
          </div>
          <div className={styles.btnsec}>
              <ButtonGlobal width={88} height={32} className={styles.btn}>تماس با ما</ButtonGlobal>
              <ButtonGlobal width={88} height={32} className={styles.infobtn}>اطلاعات بیشتر</ButtonGlobal>
          </div>
      </div>
    </div>
  )
}
