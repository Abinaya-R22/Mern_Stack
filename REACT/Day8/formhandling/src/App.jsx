import { useState } from 'react'

const App = () => {

  const [mydata,setMyData]=useState("")
  const [store,setStore]=useState([])
  const[editID,setEditID]=useState(null)

  const handleChange=(e)=>{
    setMyData(e.target.value)
  }
const handleClick=()=>{
 setStore((p)=>[...p,mydata])
}
const handleEdit=(datas,items)=>{
setMyData(datas)
setEditID(items)
}
const handleUpdate=()=>{

setStore((p)=>[...p.map((e,i)=>i==editID?mydata:e)])
setMyData("")
setEditID(null)

}
  return (
    <>
      <div>
        <input type="text" value={mydata} onChange={handleChange} />
        {editID===null?(<button onClick={handleClick}>Insert</button>):
        (<button onClick={handleUpdate}>Update</button>)}

        <div>
          <ul>
            {store.map((e, i) => (
              
              <li key={i}>
              <div>{e} </div>
              <div>
              <button onClick={()=>handleEdit(e,i)}>Edit</button>
               <button onClick={()=>handleDelete(i)}>Delete</button>
               </div>
            </li>

            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export default App


    