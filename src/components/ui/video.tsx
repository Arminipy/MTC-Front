import styles from "@/styles/video.module.css";
import { ButtonGlobal } from "./buttongl";
import { IconPlayerPlayFilled } from "@tabler/icons-react";
import { useRef, useState } from "react";
import { Modal } from "./modal";

interface VideoProps{
  src?: string;
}

export function Video({src}:VideoProps){
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [open, setOpen] = useState(false)

  // const handlePlay = () => {
  //     if(!videoRef.current) return;

  //     if(!isPlaying){
  //         videoRef.current.play();
  //         setIsPlaying(true);
  //     }else{
  //       videoRef.current.pause();
  //       setIsPlaying(false)
  //     }
  // }
  

  const closeModal = ()=>{
    if(videoRef.current){
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setOpen(false)
  }
  return(
    <>
    <div className={styles.videoFrame}>
        <div className={styles.thumbnail}>
          <ButtonGlobal width={66} height={66} className={styles.videoBtn} onClick={() => setOpen(true)}>
            <IconPlayerPlayFilled size={32} color="#7A3197"/>
          </ButtonGlobal>
        </div>
    
     <Modal open={open} onClose={closeModal}>
        <video
          ref={videoRef}
          src={src}
          autoPlay
          controls
          className={styles.video}
        ></video>
     </Modal>
      
    </div>
    </>
  )
}
