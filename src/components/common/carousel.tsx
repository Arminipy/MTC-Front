import { Swiper, SwiperSlide } from "swiper/react"
import { ProductCard } from "./productCard"

export function Carousel(){
  return(
    <Swiper scrollbar={{draggable: true}}>
      <SwiperSlide>
        {<ProductCard/>}
      </SwiperSlide>
    </Swiper>
  )
}
