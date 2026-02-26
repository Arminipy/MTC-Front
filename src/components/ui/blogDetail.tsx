import styles from "@/styles/blogDetail.module.css"
import Image from "next/image";
import { IconUserEdit } from "@tabler/icons-react";

interface BlogDetailProps{
    views?: number;
    publishedAt: string;
    readTime?: number;
    id?: number;
    title?: string;
    article?: string;
    image: string;
}

export function BlogDetail({views, publishedAt, readTime, title, id, article, image}: BlogDetailProps){
  
const date = new Date(publishedAt || "29 مهر 1404");

const formatedDate = date.toLocaleDateString("fa-IR",{
  year: "numeric",
  month: "long",
  day: "numeric"
})

  return(
    <div className={styles.fullBlog}>
        <div className={styles.postCard}>
          <div className={styles.imageBox}>
            <Image src={image} 
                   alt={image}
                   width={358}
                   height={195}
                   className={styles.image}/>
          </div>
          <div className={styles.detail}>
              <div className={styles.items}>
                    <span>{views?.toLocaleString("fa-IR") ?? 0} بازدید</span>
              </div>
              <div className={styles.items}>
                  <span>{formatedDate ?? 0}</span>
              </div>
              <div className={styles.items}>
                  <span>مدت زمان مطالعه: {readTime?.toLocaleString("fa-IR")}دقیقه</span>
              </div>
          </div>
          <div className={styles.title}>
            <p>{title}</p>
          </div>
        </div>
        <div className={styles.articleSection}>
          <div className={styles.writer}>
              <IconUserEdit width={24} height={24} color="#7A3197"/>
              <span>نویسنده :محسن جمشیدی</span>
          </div>
          <div className={styles.article}>
              <p>{article}</p>
          </div>
        </div>
      </div>
  )
}
