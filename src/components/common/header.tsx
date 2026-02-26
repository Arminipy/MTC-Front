import { ShoppingCart, User } from 'lucide-react';
import styles from "../../styles/header.module.css"
import Image from 'next/image';
import { ButtonGlobal } from '../ui/buttongl';
import { DrawerMenu } from './drawerMenu';
import { IconMenu2 } from '@tabler/icons-react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function Header() {
  const {state} = useCart()
  return (
    <header className={styles.header}>
      <div  className={styles.rightbar}>
         <div className={styles.navbtn}>
            <DrawerMenu>
             <ButtonGlobal className={styles.btn}>
              <IconMenu2 color='#fff' width={24}/>
             </ButtonGlobal>
            </DrawerMenu>
          </div>
          <div className={styles.logo}>
            <Image src="/logo-neutral.png" 
                   alt='logo-neutral' 
                   width={73} 
                   height={56}/>
          </div>
      </div>
      <div  className={styles.leftbar}>
       <div className={styles.navbtn}>
        <ButtonGlobal className={styles.btn}>
          <User color='#fff' />
        </ButtonGlobal>
        </div>
        <div className={styles.navbtn}>
          <Link href="/cart">
          <ButtonGlobal className={styles.btn}>
            <ShoppingCart color='#fff' />
          </ButtonGlobal>
          {state.items.length &&<div className={styles.len}>{state.items.length > 0 && <p>{state.items.length}</p>}</div> || undefined}
          </Link>
        </div>
      </div>
    </header>
  );
}
