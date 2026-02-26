import styles from "@/styles/callTime.module.css";
import { IconPhoneFilled } from "@tabler/icons-react";
import Link from "next/link";


type TablerIconType = React.ComponentType<{
  size?: number;
  color?: string;
  stroke?: number;
}>;

interface CallTimeProps{
  socialTxt?: string;
  socialIcon?: TablerIconType;
  socialIconSec?: TablerIconType;
  iconSize? : number;
  iconColor?: string;
  line?: boolean | false;

}

export function CallTime({socialTxt,
                  socialIcon: IconComponent,
                  socialIconSec: Icon,
                  iconColor,
                  iconSize=24,
                  line
             }:CallTimeProps){
  return(
    <div className={styles.mainFrame}>
      <div className={styles.txtFrame}>
          <p>ساعات پاسخگویی:</p>
          <p>شنبه تا چهارشنبه - 10 الی 21</p>
          <p>پنجشنبه - 10 الی 16</p>
      </div>
      
      <div className={styles.phoneNum}>
        <div className={styles.items}>
          <IconPhoneFilled size={49} color="#fff"/>
          <p>لاین 1</p>
        </div>
        <div className={styles.items}>
          <IconPhoneFilled size={49} color="#fff"/>
          <p>لاین 2</p>
        </div>
        <div className={styles.items}>
          <IconPhoneFilled size={49} color="#fff"/>
          <p>لاین 3</p>
        </div>   
      </div>
      {line ? <div className={styles.line}></div>: undefined}
      {IconComponent && <p className={styles.socialTxt}>{socialTxt}</p>}
      <div className={styles.iconBox}>
        <div className={styles.icon}>
          {IconComponent && <Link href="#"><IconComponent size={iconSize} color={iconColor}/></Link>}
          {IconComponent && <p>اینستاگرام</p>}
        </div>
          <div className={styles.icon}>
          {Icon && <Link href="#"><Icon size={iconSize} color={iconColor}/></Link>}
          {Icon && <p>واتساپ</p>}
          </div>
      </div>
    </div>
  )
}
