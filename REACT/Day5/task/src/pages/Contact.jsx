import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {

     const navigate=useNavigate()
    
  return (
   <>
    <section className="p-10">
        <h1 className="text-4xl font-bold text-center mb-5">Contact Page</h1>
  <div className="bg-cyan-400 p-10 flex justify-center items-center">

    <form className="flex flex-col gap-5 w-96">

      <div className="flex items-center justify-between">
        <label>Enter the Name</label>
        <input type="text" className="p-2 rounded border w-52" />
      </div>

      <div className="flex items-center justify-between">
        <label>Enter the Age</label>
        <input type="text" className="p-2 rounded border w-52" />
      </div>

      <div className="flex items-center justify-between">
        <label>Enter the Mobile</label>
        <input type="text" className="p-2 rounded border w-52" />
      </div>

      <div className="flex items-center justify-between">
        <label>Enter the Email</label>
        <input type="email" className="p-2 rounded border w-52" />
      </div>
        <button  className="bg-yellow-700 w-30 rounded-lg p-2 block mx-auto ">
        Register
        </button>
         <div className="flex justify-center gap-3 mt-3">
        <button type="button"onClick={()=> navigate(-1)}  className="bg-blue-700 w-30 rounded-lg p-2 ">
       Back
        </button>
     
     
        <button type="button"  onClick={() => navigate(1)}  className="bg-blue-700 w-30 rounded-lg p-2 ">
      Next
        </button>
        </div>


  

 </form>
         
   

</div>
</section>
   
   
   
   
   
   
   </>
  )
}

export default Contact