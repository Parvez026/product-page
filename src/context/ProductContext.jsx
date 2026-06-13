import { createContext, useEffect, useState } from "react"
import { getData } from "../api/ProductApi"

export const productDataContext=createContext()
const ProductContext = (props) => {
     const [productData, setProductData] = useState([])
    const setData=async()=>{
        const data=await getData()
        setProductData(data)
    }
    useEffect(function(){
        setData()
    },[])
  return (
    <div>
        <productDataContext.Provider value={productData}>
          {props.children}
        </productDataContext.Provider>
    </div>
  )
}

export default ProductContext