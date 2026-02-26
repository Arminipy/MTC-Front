import styles from "@/styles/footer.module.css"
import Link from "next/link";
import Image from "next/image";
export function Footer(){
  return(
    <div className={styles.footer}>
        <div className={styles.top}>
            <div className={styles.right}>
                <p className={styles.hint}>راهنمای جامع خرید</p>
                <p className={styles.slogan}>به ما بفروشید!</p>
                <div className={styles.linkItem}>
                  <Link href="#">تماس با ما</Link>
                </div>
                <div className={styles.linkItem}>
                  <Link href="#">درباره ما</Link>
                </div>
                <div className={styles.linkItem}>
                  <Link href="#">وبلاگ</Link>
                </div>
                <p className={styles.toman}>درگاه پرداخت امن <span>تومن</span></p>   
            </div>
            <div className={styles.left}>
                <Image src="/logo-footer.png"
                       alt="logo"
                       width={140}
                       height={100}
                       className={styles.image}/>
                <p>مرکز مبادله ی تلفن همراه</p>
                <div className={styles.phone}>
                  <p>0912-3456789</p>
                   <p>021-33796696</p>
                </div>
            </div>
        </div>
        <div className={styles.bottom}>
            <div className={styles.enamad}>
                <Image src="/namad1.png" 
                       alt="namad-1"
                       width={36}
                       height={36}/>
                <Image src="/namad2.png" 
                       alt="namad-2"
                       width={36}
                       height={36}/>
                <Image src="/namad3.png" 
                       alt="namad-3"
                       width={36}
                       height={36}/>
                <Image src="/namad4.png" 
                       alt="namad-4"
                       width={36}
                       height={36}/>
            </div>
            <div className={styles.legal}>
              <p>
                تمامی حقوق مطعلق به وبسایت (مرکز مبادلات تلفن همراه) میباشد
              </p>
            </div>

        </div>
    </div>
  )
}
