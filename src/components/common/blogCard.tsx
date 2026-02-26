import styles from "@/styles/blogCard.module.css"
import Image from "next/image";
import Link from "next/link";
import { ButtonGlobal } from "../ui/buttongl";

interface BlogCardProps{
  id?: string | number;
  title?: string;
  image?: string;
  description: string;
  author: string;
  date: string;
  slug: string;
}

export function BlogCard({id, image, title, description, author, date, slug}: BlogCardProps){

  function descLen(){
    if(description.length > 110){
      return `${description.slice(0, 110)}` + "..."
    }else{
      return description
    }
  }
  const time = new Date(date)
  const formateddate = time.toLocaleString("fa-IR",{
    year: "numeric",
    month: "long",
    day: "numeric"
  })

  return(
        <div className={styles.blogCard}>
            <div className={styles.image}>
                <Image src={image || "#"} alt={title || image ? image + "picture" : "no-image"} width={320} height={183}/>
            </div>
            <div className={styles.textSection}>
                <h1 className={styles.title}>
                    {title || "راهنمای جامع خرید موبایل دست دوم !"}
                </h1>
                <p className={styles.description}>
                    {descLen() || "هنگام خرید گوشی کارکرده لازم است به نکاتی توجه کرد تا خریدی مطمئن‌تر و بدون پشیمان را تجربه کرد. این نکات "}
                </p>
            </div>
            <div className={styles.details}>
                <div className={styles.author}>
                   <p> نویسنده :{author}</p>
                </div>
                <div className={styles.date}>
                    <span>{formateddate}</span>
                </div>
            </div>
            <div className={styles.btn}>
              <ButtonGlobal width={288} height={40} className={styles.btnGL}>
                  <Link href={`/blog/${slug}`}>
                    مطالعه ادامه مقاله
                  </Link>
              </ButtonGlobal>
            </div>
        </div>
  )
}
