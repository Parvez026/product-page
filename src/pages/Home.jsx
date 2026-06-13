import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-[url('https://images.unsplash.com/photo-1592490440473-b7f824510e50?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] h-screen w-full">
      <div className="text-center absolute left-1/2 top-1/2 -translate-1/2">
      <h1 className="text-9xl whitespace-nowrap font-bold">
        This is Home Page
      </h1>
      <button
        onClick={()=>{
            navigate("/product")
        }}
        className="px-4 py-2 bg-emerald-500 rounded text-2xl font-semibold mt-8 cursor-pointer"
      >
        Explore All Products
      </button>
    </div>
    </div>
  );
};

export default Home;
