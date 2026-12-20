import { useState } from "react"


const App = () => {
  const[array,setArray]=useState(["HTML","CSS"])
//Add a element
  const handleAdding=()=>{
  // method-1
  //   const copy=[...array,"JS","React"]
  //  setArray(copy)

   // method-2
  setArray((p)=>[...p,,"JS","React"])

  }

//Update a element
 const handleUpdate=(userid)=>{
//Method-2
const copying=[...array]
const updateData=copying.map((e,i)=>i==userid?"SQL":e)
setArray(updateData)

 }
const handleDelete=(userid)=>{
  const copy=[...array]
const deleteElement=copy.filter((e,i)=>i!==userid)
setArray(deleteElement)
}
  return (
    <>
  <div>
{array.map((e,i)=>(

<div key={i}>
<p>{e}</p>
<button onClick={()=>handleUpdate(i)}>Update Skill</button>
<button onClick={()=>handleDelete(i)}>Delete Skill</button>
</div>



))}

<button onClick={handleAdding}>Add Skill</button>




  </div>
    
    
    </>
  )
}

export default App