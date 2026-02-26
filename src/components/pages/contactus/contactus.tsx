import { Footer } from "@/components/common/footer";
import Header from "@/components/common/header";
import { CallTime } from "@/components/ui/callTime";
import styles from "@/styles/contactus.module.css";
import { IconBrandWhatsappFilled,IconBrandInstagramFilled } from "@tabler/icons-react";

export function ContactUS(){
  return(
    <>
    <Header/>
    <div className={styles.contactSection}>
      <div className={styles.txtBox}>
        <h1>تماس با ما</h1>
        <p>شما کاربران گرانقدر، در هر مرحله از خرید خود، میتوانید با ما در تماس باشید تا همکاران ما در تمام مسیر در کنار شما باشند و تجربه خرید لذت بخش، سریع و مطمعن را برای شما عزیزان به ارمقان آورند.</p>
      </div>
      <CallTime line={true} 
                socialTxt={"ارتباط از طریق سوشیال مدیا"}
                socialIcon={IconBrandInstagramFilled}
                iconSize={40}
                iconColor="#fff"
                socialIconSec={IconBrandWhatsappFilled}/>
                
    </div>
    <Footer/>
    </>
  )
}
