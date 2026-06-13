import { useContext } from "react";
import { productDataContext } from "../context/ProductContext";
import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const productData = useContext(productDataContext);
 const {id} =useParams()
 let selectedProduct=''
 if(productData.length>0){
    selectedProduct=productData.find((elem)=>elem.id==id)
 }
  return (
  <div className="w-full h-screen flex items-center justify-center">
      <div className="bg-amber-200 w-1/2 h-180 flex items-center justify-center flex-col rounded">
      <img className="w-130 h-130  object-contain" src={selectedProduct.image} alt="" />
      <h2 className="text-xl font-semibold mt-5">{selectedProduct.title}</h2>
      <h4 className="font-bold ">${selectedProduct.price}</h4>
    </div>
  </div>
  );
};

export default ProductDetail;
