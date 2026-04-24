import { use } from "react";
import ModelCart from "./ModelCart";

const Models = ({ modelPromise, carts, setCarts }) => {
  const models = use(modelPromise)


  return (
    <div className="py-20 max-w-7xl mx-auto">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-[#101727] mb-2">Premium Digital Tools</h1>
        <p className="font-light text-[#101727] mb-4">Choose from our curated collection of premium digital products designed <br></br> to boost your productivity and creativity.</p>
      </div>
      {/* <div className="flex justify-center mt-6"> */}
      {/* <div className="flex items-center  bg-gray-100 p-1 rounded-full w-fit"> */}


      {/* <div class="tabs tabs-box">
          <input type="radio" name="my_tabs_1" class="tab" aria-label="Tab 1" />
          <input type="radio" name="my_tabs_1" class="tab" aria-label="Tab 2" checked="checked" />

        </div> */}


      {/* <button className="px-5 py-2 rounded-full bg-purple-600 text-white font-medium shadow">Products</button>
          <button className="px-5 py-2 rounded-full text-gray-600 font-medium">Cart</button> */}
      {/* </div> */}
      {/* </div> */}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2.5 mt-10">
        {models.map(model => (
          <ModelCart key={model.id} model={model} carts={carts} setCarts={setCarts}></ModelCart>
        ))}
      </div>

    </div>
  );
};

export default Models;