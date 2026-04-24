
import { useState } from "react";
import Banner from "./component/banner";
import Footer from "./component/Footer";
import Models from "./component/Models";
import NavBar from "./component/Navbar"
import Stats from "./component/Stats";
import Cart from "./component/cart";

const getModels = async () => {
  const res = await fetch("/models.json")
  return res.json()
}



const modelPromise = getModels()

function App() {
  const [activeTab, setActiveTab] = useState("product")
  const [carts, setCarts] = useState([])



  return (
    <>

      <NavBar />
      <Banner></Banner>

      <Stats></Stats>
      {/* name of each tab group should be unique */}
      <div className="tabs tabs-box justify-center bg-transparent space-x-2">
        <input type="radio" name="my_tabs_1" className="tab px-5 py-2 rounded-full w-40 text-gray-600 font-medium" aria-label="Product" defaultChecked onClick={() => setActiveTab("product")} />
        <input type="radio" name="my_tabs_1" className="tab px-5 py-2 rounded-full w-40 text-gray-600 font-medium" aria-label={`Cart(${carts.length})`} onClick={() => setActiveTab("cart")} />

      </div>
      {activeTab === "product" ? <Models Models modelPromise={modelPromise} carts={carts} setCarts={setCarts}></Models > : null
      }
      {activeTab === "cart" ? <Cart carts={carts} setCarts={setCarts} ></Cart> : null}
      <Footer></Footer>
    </>
  );
}

export default App
