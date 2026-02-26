import { BlogBox } from "@/components/common/blogBox";
import { BlogCard } from "@/components/common/blogCard";
import { Footer } from "@/components/common/footer";
import Header from "@/components/common/header";
import { ButtonGlobal } from "@/components/ui/buttongl";
import styles from "@/styles/blog.module.css";
import { IconLoader3 } from "@tabler/icons-react";
import { useState } from "react";
import { posts } from "@/lib/data";



export function Blog(){
  const [visiblePost, setVisiblePost] = useState(5);
  const [loading, setLoading] = useState(false)

  const loadMore = () => {
    setLoading(true)
    setTimeout(()=>{
      setVisiblePost(prev => prev + 3);
      setLoading(false)
    }, 500)

  }

  return(
    <>
      <Header/>
      <div className={styles.carouselTitle}>
          <h3>داغ ترین مقالات !</h3>
      </div>
      <BlogCard image="/sample.png" description="" author="محسن جمشیدی " date="{}" id={1} slug="how-to-bring-her-back"/>
      <div className={styles.carouselTitle}>
        <h3>همه مقالات</h3>
      </div>
      {posts.slice(0, visiblePost).map((post)=>(
          <BlogBox key={post.id} image={post.image} title={post.title} author={post.author} date={post.date} slug={post.slug} />
      )
      )}
    
       {visiblePost < posts.length && 
       <div className={styles.loadMore}>
        <ButtonGlobal onClick={loadMore}>
          <IconLoader3 width={56} height={56} color="#fff" className={loading ? styles.spin : ""}/>
        </ButtonGlobal>
        <p>بارگزاری مقالات بیشتر</p>
      </div>}
      <Footer/>
    </>
  )
} 
