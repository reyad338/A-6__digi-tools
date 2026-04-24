import { toast } from "react-toastify";


const Cart = ({ carts, setCarts }) => {
  const tP = carts.reduce((sum, item) => sum + item.price, 0)
  const handlePayment = () => {
    setCarts([])
    toast.success("Peyment Successfully...!")
  };

  const handleDelete = (item) => {
    const filterArray = carts.filter(c => c.id !== item.id)
    setCarts(filterArray);
    toast.success("item deleted!!")
  };

  return (

    <div div className='p-10 space-y-5 max-w-7xl mx-auto' >
      <h1>Your Carts</h1>

      {
        carts.map(item =>
          <div className='flex justify-between items-center shadow-lg rounded-lg p-4' key={item.id}>
            <div className='flex justify-between gap-11'>

              <div> <img className='h-11 w-11 object-contain' src={item.image} /></div>
              <div>
                <h2>{item.title}</h2>
                <p>{item.price}$/ month</p>
              </div>

            </div>

            <div>
              <button onClick={() => handleDelete(item)} className="btn btn-error text-white">Delete</button>
            </div>


          </div>)

      }
      <div className='flex justify-between shadow-lg rounded-lg p-3 items-center bg-[#4F39F6] font-bold text-white'>
        <div>Total</div>
        <div>{tP}$</div>
      </div>

      <button onClick={handlePayment} className='w-full btn btn-primary'>Proceed To Check OuT</button>
    </div >
  )
}

export default Cart