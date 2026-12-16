import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {

 const navigate=useNavigate()
    const handleClick=()=>{
        navigate(1)
    }
  const handleClicking=()=>{
        navigate(-1)
    }



  return (
   <>
   
   <h1 className="text-4xl font-bold text-center mt-5">About Page</h1>
   <section className="p-10">
        <div className="p-2 flex justify-center items-center bg-fuchsia-600 h-100">

            <h2 className="bg-amber-300 p-2 w-30 text-center">This is about page </h2>

        </div>

        <div className="flex justify-center gap-3 mt-3">

      <button onClick={handleClicking} className="bg-blue-700 w-30 rounded-lg p-2 ">
       Back
      </button>


     
       <button onClick={() => navigate("/contact")} className="bg-blue-700 w-30 rounded-lg p-2">
        Go To Contact
       </button>      

       <button onClick={handleClick} className="bg-blue-700 w-30 rounded-lg p-2">
        Next
       </button>

  

</div>
      </section>
    
   
   
   
   </>
  )
}

export default About