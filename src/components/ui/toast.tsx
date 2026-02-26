import styles from "@/styles/toast.module.css";

interface ToastProps{
  text: string;
  style?: React.CSSProperties;
  colorType?: "sucess" | "danger";
  className?: string; 
}

export function Toast({style={}, text, className="" ,colorType="sucess"}: ToastProps){
  const sucessColor = "#8FD96C";
  const dangerColor = "#D96C6C";

  const inline : React.CSSProperties = {
    backgroundColor : colorType == "sucess" ? sucessColor : dangerColor,
    color: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "8px 16px",
    borderRadius: "4px"
  }
  
  return(
    <div className={styles.toastContainer}>
      <div className={`${styles.toast} ${className}`} style={inline}>
        <p>{text}</p>
      </div>
    </div>
  )
}
