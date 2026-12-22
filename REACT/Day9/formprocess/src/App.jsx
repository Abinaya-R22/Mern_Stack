import { useState } from "react"

const App=()=>{

const[myformdata,setMyFormData]=useState({username:"",userage:"",useremail:""})
const[arr,SetArr]=useState([])
const
const handleChange=(e)=>{
const updateObject={...myformdata,[e.target.name]: e.target.value}
setMyFormData(updateObject);




}

const handleSubmit=(e)=>{

e.preventDefault()
SetArr((p)=>[...p,myformdata])
setMyFormData({username:"",userage:"",useremail:""})

}









return(<>
<form onSubmit={handleSubmit}>
<input type="text" name="username" onChange={handleChange} placeholder="Enter the name" value={myformdata.username}/>
<input type="text" name="userage" onChange={handleChange} placeholder="Enter the age" value={myformdata.userage}/>
<input type="text" name="useremail" onChange={handleChange} placeholder="Enter the email" value={myformdata.useremail}/>
<input type="submit" value={"Adding"} />

</form>

<div>
  {arr.map((e,i)=>(
  <div key={i}>
   <h2>{e.username}</h2>
   <p>{e.userage}</p>
   <p>{e.useremail}</p>
   <button onClick={()=>editDatas(e,i)}></button>

  </div>



  ))}
</div>
</>)
}
export default App
