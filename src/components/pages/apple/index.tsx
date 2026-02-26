import { Footer } from "@/components/common/footer"
import Header from "@/components/common/header"
import { ProductCard } from "@/components/common/productCard"
import { ProductTitle } from "@/components/common/productTitle"
import { Usps } from "@/components/ui/usps"

export function IPhones(){
  return <div>
    <Header/>
    <ProductTitle txt="17 Series"/>
    <ProductCard/>
    <ProductTitle txt="16 Series"/>
    <ProductCard/>
    <ProductTitle txt="15 Series"/>
    <ProductCard/>
    <ProductTitle txt="14 Series"/>
    <ProductCard/>
    <ProductTitle txt="13 Series"/>
    <ProductCard/>
    <ProductTitle txt="12/11/X Series"/>
    <ProductCard/>
    <Usps/>
    <Footer/>
  </div>
}
