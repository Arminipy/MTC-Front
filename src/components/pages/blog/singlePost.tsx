import { Footer } from "@/components/common/footer";
import Header from "@/components/common/header";
import { BlogDetail } from "@/components/ui/blogDetail";
import { useRouter } from "next/router";
import styles from "@/styles/[id].module.css"
import { ButtonGlobal } from "@/components/ui/buttongl";
import { posts } from "@/lib/data"; 


export default function SinglePost(){
  const router = useRouter()
  const post = posts.find(p => p.slug === router.query.slug);

  if (!post){
    return(
        <>
          <Header/>
          <div className={styles.nothongBox}>
            <p>مقاله یافت نشد</p>
            <ButtonGlobal className={styles.btn} onClick={() => router.push("/blog")}>بازگشت به بلاگ</ButtonGlobal>
          </div>
          
          <Footer/>
        </>
    )
  }

  return (
    <>
    <Header/>
    <BlogDetail key={post.id}
                publishedAt={post.date} 
                views={post.view || 0} 
                readTime={post.readingIn} 
                title={post.title}
                article={post.body}
                image={post.image}/>
    <Footer/>
    </>
  )
}
