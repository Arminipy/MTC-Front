import { ListLink } from "@/components/common/listLink";
import { IconBatteryVertical4, IconBrandAppleFilled, IconCircleCheckFilled} from "@tabler/icons-react";
import Header from "@/components/common/header";
import { IconCap } from "@/components/common/iconcap";
import { ProductCard } from "@/components/common/productCard";
import { IconBrandAndroid } from "@tabler/icons-react";
import { Usps } from "@/components/ui/usps";
import { PaymentInfo } from "@/components/common/paymentInfo";
import { Footer } from "@/components/common/footer";
import styles from "@/styles/home.module.css"

export function HomePage() {
  return <div><Header/>
  <div className={styles.icon}>
  <IconCap icon={IconBrandAppleFilled} iconSize={100} iconColor="white"
             caption='فروش ویژه'/>
  </div>
  <ProductCard icon={IconBatteryVertical4} txt="96%" iconColor="#fff" iconSize={30} 
               chargeCycle="56 بار شارژ" phoneFrame="بدون خط و خش" phoneBody="بدون خط و خش" screen="بدون مشکل" id={1} image="/apple.png"/>
  <ListLink brand="اپل"/>
  <div className={styles.icon}>
  <IconCap icon={IconBrandAndroid} iconSize={100} iconColor="white"
             caption='فروش ویژه'/>
  </div>
  <ProductCard icon={IconCircleCheckFilled} iconColor="#fff" iconSize={30} txt="مشابه نو" phoneFrame="خط و خش جزئی" phoneBody="بئون خط و خش" screen="سالم" spares="بدون مشکل " id={2} image="/apple.png"/> 
  <ListLink brand="اندروید"/>
  <Usps/>
  <PaymentInfo/>
  <Footer/>
  </div>;
}
