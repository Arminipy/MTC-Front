import styles from "@/styles/buttongl.module.css"


interface ButtonGlobalProps extends React.ButtonHTMLAttributes<HTMLButtonElement>{
  children?: React.ReactNode;
  width?: number | string;
  height?: number | string;
  className?: string;
  style?: React.CSSProperties;
  
}

export function ButtonGlobal({
  children,
  width,
  height,
  className = "",
  style = {},
  ...rest
  
}:ButtonGlobalProps){
  const normalization = (item?: string | number) => (typeof item === "number" ? `${item}px` : item || undefined);

  const inline: React.CSSProperties = {
    width : normalization(width),
    height: normalization(height),
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    ...style
  }

  const base = ""
  return(<>
   <button type="button" className={`${base} ${className}`.trim() } 
   style={inline} 
   {...rest}
   
   >{children}</button>
   </>
  )
}
