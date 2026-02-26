import { Drawer } from "vaul";
import styles from "@/styles/drawer.module.css"
import Image from "next/image";
import { IconCap } from "./iconcap";
import { IconBrandAppleFilled, IconBrandAndroid, IconPhoneFilled, IconBrandWhatsappFilled, IconBrandInstagramFilled } from "@tabler/icons-react";
import Link from "next/link";

interface DrawerProps{
  children: React.ReactNode;
}

export function DrawerMenu({children}: DrawerProps){
  return(
    <Drawer.Root direction="right">
        <Drawer.Trigger asChild>{children}</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Overlay className={styles.overlay}/>
            <Drawer.Content className={styles.content}>
              <div className={styles.menu}>
                <div className={styles.logo}>
                  <Link href="/">
                    <Image src="/logo-bw.png" alt="logo-bw" width={91} height={65}/>
                  </Link>
                </div>
                <div className={styles.line}></div>
                <div className={styles.productLinks}>
                  <div className={styles.productItems}>
                    <Link href="/apple">
                      <IconCap icon={IconBrandAppleFilled} caption="لیست محصولات اپل" iconSize={80} iconColor="#fff"/>
                    </Link>
                  </div>
                  <div className={styles.productItems}>
                    <Link href="/android">
                      <IconCap icon={IconBrandAndroid} caption="لیست محصولات اندروید" iconSize={80} iconColor="#fff"/>
                    </Link>
                  </div>
                </div>
               <div className={styles.line}></div> 
               <div className={styles.simpleMenu}>
                  <div className={styles.item}>
                    <Link href="#">به ما بفروشید!</Link>
                  </div>
                   <div className={styles.item}>
                    <Link href="#">راهنمای جامع خرید !</Link>
                  </div>
                   <div className={styles.item}>
                    <Link href="/blog">وبلاگ !</Link>
                  </div>
               </div>
                 <div className={styles.line}></div> 
                    <div className={styles.phones}>
                      <div className={styles.phone}>
                        <IconPhoneFilled color="#fff" size={40}/>
                        <p>لاین 1</p>
                      </div>
                      <div className={styles.phone}>
                        <IconPhoneFilled color="#fff" size={40}/>
                        <p>لاین 1</p>
                      </div>
                      <div className={styles.phone}>
                        <IconPhoneFilled color="#fff" size={40}/>
                        <p>لاین 1</p>
                      </div>
                 </div>
                   <div className={styles.line}></div>
                   <div className={styles.socialMedia}>
                    <div className={styles.txt}>
                      <p>ارتباط از طریق سوشال مدیا</p>
                    </div>
                    <div className={styles.social}>
                      <div className={styles.iconBox}>
                        <Link href="#">
                          <IconBrandInstagramFilled size={48} color="#fff"/>
                          <p>اینستاگرام</p>
                        </Link>
                      </div>
                      <div className={styles.iconBox}>
                        <Link href="#">
                          <IconBrandWhatsappFilled size={48} color="#fff"/>
                          <p>واتساپ</p>
                        </Link>
                      </div>
                    </div>
                   </div>
              </div>
            </Drawer.Content>
        </Drawer.Portal>
    </Drawer.Root>
  )
}
