import styles from "@/styles/productTitle.module.css"

interface ProductTitleProps{
  txt? : string;
}
export function ProductTitle({txt}: ProductTitleProps){
  return(
    <div className={styles.title}>
        <p className={styles.txt}>{txt}</p>
    </div>
  )
}
