import styles from "@/styles/blogBox.module.css"
import Image from "next/image";
import Link from "next/link";
import { ButtonGlobal } from "../ui/buttongl";


interface BlogBoxProps{
  key: number | string;
  image: string;
  title: string;
  author: string;
  date: string;
  views?: number;
  readTime?: number;
  article?: string;
  slug: string;
}

export function BlogBox({key,image, title, author, date,slug }: BlogBoxProps){
  const dt = new Date(date)
  const dateFormat = dt.toLocaleString("fa-IR",{
    year: "numeric",
    month: "long",
    day: "numeric"
  })

  
  return(
    <div className={styles.boxContainer}>
      <div className={styles.box}>
        <div className={styles.rightSide}>
              <Image width={125} height={125} src={image} alt={image} className={styles.postImage}/>
        </div>
        <div className={styles.leftSide}>
          <div className={styles.title}>
            <p>{title.length > 50 ? title.slice(0, 50) : title}</p>
          </div>
          <div className={styles.detail}>
              <span>نویسنده: {author}</span>
              <span>{dateFormat}</span>
          </div>
          <div className={styles.button}>
            <Link href={`/blog/${slug}`}>
                <ButtonGlobal width={182} height={29} className={styles.btn}>مطالعه ادامه مقاله</ButtonGlobal>
            </Link> 
          </div>
        </div>
      </div>
     
    </div>

  )
}
