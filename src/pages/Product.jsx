import { useContext } from "react";
import { Link } from "react-router-dom";
import { productDataContext } from "../context/ProductContext";

const Product = () => {
  const productData = useContext(productDataContext);
  let renderData=''
  if(productData.length>0){
   renderData= productData.map((elem, idx) => {
        return (
          <Link className="bg-amber-200 w-88 flex flex-col items-center rounded-2xl"
          key={idx} 
          to={`/product/${elem.id}`}>
            <img className="w-50 h-50 object-contain" src={elem.image} alt="" />
            <h2 className="text-xl font-semibold">{elem.title}</h2>
            <h4 className="font-bold ">${elem.price}</h4>
          </Link>
        );
      })
  }
  return (
    <div className="flex flex-wrap gap-5 bg-gray-300">
      {renderData}
    </div>
  );
};

export default Product;
