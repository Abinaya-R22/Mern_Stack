import  {  useState } from 'react'

const App = () => {
  const[userdatas,setUserdatas]=useState({username:"",useremail:"",userage:""})
  const[arr,setArr]=useState([])
  const[ediID,setediID]=useState(null)
  const handleChange=(e)=>{
  const copy={...userdatas,[e.target.name]:e.target.value}
  setUserdatas(copy)

  }

  const handleClick=(e)=>{
    e.preventDefault()
    const obj={id:Date.now(),username:userdatas.username,useremail:userdatas.useremail,userage:userdatas.userage}
   setArr([...arr, obj])
  }

  const handleEdit=(user)=>{
    setUserdatas(user)
    setediID(user.id)
    
  }
const handleUpdate=(e)=>{
    e.preventDefault()
    setArr((p)=>[...p].map((user)=>
      user.id===ediID ? {...user,...userdatas} : user
    ))
    setUserdatas({username:"",useremail:"",userage:""})
    setediID(null)
}


  const handleDelete=(id)=>{
    setArr((p)=>[...p].filter((user)=>user.id!==id))
  }


  return (
    <>
    <form >
    <input type="text" name="username" placeholder='Enter the Name' onChange={handleChange} value={userdatas.username} />
     <input type="text" name="useremail" placeholder='Enter the Email' onChange={handleChange} value={userdatas.useremail} />
      <input type="text" name="userage" placeholder='Enter the Age' onChange={handleChange} value={userdatas.userage} />
        {ediID===null?<button onClick={handleClick}>Add Task</button>:<button onClick={handleUpdate}>Update</button>}
    </form>

    {arr.length==0?<p>No Data Found </p>:arr.map((e)=>(
<div key={e.id}>
<p>{e.username}</p>
<p>{e.useremail}</p>
<p>{e.userage}</p>
<button type="button" onClick={()=>handleEdit(e)}>Edit</button>
<button onClick={()=>handleDelete(e.id)}>Delete</button>


</div>




    ))}
    
    </>
  )
}

export default App
