import { useState } from "react";
import { toast } from "react-toastify";


const ModelCart = ({ model, carts, setCarts }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscription = () => {
    setIsSubscribed(true)
    const isFound = carts.find(item => item.id === model.id)
    if (isFound) {
      toast.error("Item Already Purchased")
      return
    }
    setCarts([...carts, model])
    toast.success("Item added to cart")

  }
  return (
    <div className="shadow-lg rounded-lg p-5 border border-gray-50 ">
      <div className="flex justify-center items-center h-56 bg-zinc-50">
        <img className="w-40 h-40 object-contain" src={model.image} />
      </div>


      <div className="p-5">
        <h2 className="font-bold text-3xl text-center my-4">{model.title}</h2>
        <p> {model.description} </p>
        <div className="my-3.5 text-2xl font-bold">
          {model.price}$ /month
        </div>

        <button onClick={handleSubscription} className="btn w-full bg-[#8B2CF5] hover:bg-[#7A22D3] text-white font-medium py-3 px-10 rounded-full transition-colors duration-300">{isSubscribed ? "Purchased" : "Buy Now"}</button>
      </div>

    </div>
  );
};

export default ModelCart