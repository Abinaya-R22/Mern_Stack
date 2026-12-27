import { useState } from "react"

const App=()=>{

const[myformdata,setMyFormData]=useState({username:"",userage:"",useremail:""})
const[arr,setArr]=useState([])
const [editID,setEditID]=useState(null)

const handleChange=(e)=>{
const updateObject={...myformdata,[e.target.name]: e.target.value}
setMyFormData(updateObject)
}

const handleSubmit=(e)=>{
e.preventDefault()
setArr((p)=>[...p,myformdata])
setMyFormData({userage:"",useremail:"",username:"",})
alert("Updated Successfully")

};

const editDatas=(users,editid)=>{
setMyFormData(users)
setEditID(editid)

}

const handleUpdate=(e)=>{

  e.preventDefault()
  setArr((p)=>[...p].map((e,i)=>i==editID?{...e,...myformdata}:e))
  alert("Updated Datas")
  setMyFormData({userage:"",useremail:"",username:""})
  setEditID(null)

}

const deleteDatas=(userid)=>{
setArr((p)=>[...p].filter((e,i)=>i!==userid))
}




return(<>
<form onSubmit={editID===null?handleSubmit:handleUpdate}>
<input type="text" name="username" onChange={handleChange} placeholder="Enter the name" value={myformdata.username}/>
<input type="text" name="userage" onChange={handleChange} placeholder="Enter the age" value={myformdata.userage}/>
<input type="text" name="useremail" onChange={handleChange} placeholder="Enter the email" value={myformdata.useremail}/>
<input type="submit" value={editID==null?"Adding":"Update"} />

</form>

<div>
  {arr.length==0?<p>Data Not Found</p>:arr.map((e,i)=>(
  <div key={i}>
   <h2>{e.username}</h2>
   <p>{e.userage}</p>
   <p>{e.useremail}</p>
   <button onClick={()=>editDatas(e,i)}>Edit</button>
   <button onClick={()=>deleteDatas(i)}>Delete</button>

  </div>

  ))}

</div>
</>
)
}
export default App
