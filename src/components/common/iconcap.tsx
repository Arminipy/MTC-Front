import { Icon } from "@tabler/icons-react";
import styles from "../../styles/iconcap.module.css";

interface IconCapProps{
  icon : Icon;
  caption : string;
  iconSize? : number;
  iconColor? : string; 
  strokeWidth? : 1 | 1.5 | 2
}


export function IconCap({icon:TablerIcon,
                         caption,
                         iconSize,
                         iconColor,
                         strokeWidth}: IconCapProps){

   
  return(
   
   <div className={styles.iconcap}>
    <div className="iconsec">
      <TablerIcon size={iconSize}
                  color={iconColor} 
                  stroke={strokeWidth}/>
    </div>
    <div className={styles.capsec}>
      <p>{caption}</p>
    </div>
   </div>
  )
}
