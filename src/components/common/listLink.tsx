import Link from "next/link";
import styles from "@/styles/listLink.module.css";

interface ListLinkProps{
  brand: string;
}
export function ListLink({brand}: ListLinkProps){
  return(
    <div className={styles.linkbox}>
      <Link href="/">لیست کامل موجودی گوشی‌های {brand}</Link>
    </div>
  )
}
