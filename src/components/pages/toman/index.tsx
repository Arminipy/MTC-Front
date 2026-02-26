import { Footer } from "@/components/common/footer";
import Header from "@/components/common/header";
import { CallTime } from "@/components/ui/callTime";
import { Video } from "@/components/ui/video";
import styles from "@/styles/toman.module.css";

export function Toman(){
  return (
    <>
      <Header/>
      <div className={styles.txtBox}>
          <h1>درگاه پرداخت امن <span className={styles.colorFullText}>Escrow</span></h1>
          <p>در ادامه یک <span className={styles.colorFullText}>ویدیو آموزشی</span> توسط تیم ما برای شما عزیزان در نظر گرفته شده است، که با تماشای آن 99% ابهامات و سوالات شما، در رابطه با <span className={styles.colorFullText}>درگاه پرداخت امن</span> و نحوه عملکرد آن، برطرف خواهد شد.</p>
      </div>
      <Video src="sample.mp4"/>
      <div className={styles.txtBox}>
            <p>در صورتی نیاز به پشتیبانی در رابطه با <span className={styles.colorFullText}>درگاه پرداخت امن،</span> میتوانید در بازه های زمانی زیر با ما در تماس باشید.</p>
      </div>
      <CallTime line={false}/>
      <Footer/>
    </>
  )
}
