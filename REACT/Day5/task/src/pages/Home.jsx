import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate=useNavigate()
  return (
    <>
     <h1 className="text-4xl font-bold text-center mt-5">Home Page</h1>
      <section className="p-10">
        <div className="p-2 flex justify-center items-center bg-red-300 h-100">

            <h2 className="bg-fuchsia-900 text-white p-2 w-30 text-center">Home page</h2>

        </div>
        <div className="flex justify-center gap-3 mt-3">
        
       <button onClick={() => navigate(-1)} className="bg-blue-700 w-30 rounded-lg p-2 mt-3 ">
        Back
       </button>
        <button onClick={() => navigate("/about")} className="bg-blue-700 w-30 rounded-lg p-2 mt-3 ">
        Go To About
       </button>

        
       <button onClick={()=>navigate(1)} className="bg-blue-700 w-30 rounded-lg p-2 mt-3 ">
         Next
        </button>
       </div>
      </section>


    
    
    
    
    
    </>
  )
}

export default Home
// With block mx-auto: The button gets centered.