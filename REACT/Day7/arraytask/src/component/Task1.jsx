// Topic 1: Array

// Task 1 – Fruit Management
// Initial state:

// const [fruits, setFruits] = useState([
//   "Apple", "Mango", "Banana"
// ]);
// Requirements
// Add a new fruit using an input field.
// Update an existing fruit.
// Delete a selected fruit.
// Display the total fruit count.
// Add individual Update and Delete buttons.
// Concepts: Spread operator, map(), filter().
import { useState } from "react";

const Task1 = () => {

const [fruits, setFruits] = useState([ "Apple", "Mango", "Banana"])
const [newFruit, setNewFruit] = useState("")
const [total, setTotal] = useState(0)


// Add new fruit
const handleAdd=()=>{
setFruits((p) => [...p, newFruit]);
setNewFruit("")
}

// Update existing fruit
const handleUpdate=(userid)=>{
const copy = [...fruits];
const updatedata=copy.map((e,i)=>i==userid ?"Orange":e);
setFruits(updatedata)

}


// Delete selected fruit
const handleDelete=(userid)=>{
setFruits((p) => [...p].filter((e,i)=>i!==userid))

};


// Display total fruit count
const handleTotal=()=>{
const copy = [...fruits]
const datas = copy.length
setTotal(datas)

};


return (<>

<input type="text" value={newFruit} placeholder="Enter fruit name" onChange={(e) => setNewFruit(e.target.value)}/>

<button onClick={handleAdd}>Add</button>

<div>
{fruits.map((e, i) => (
<div key={i}>
<h2>{e}</h2>
<button onClick={() => handleUpdate(i)}>Update</button>
<button onClick={() => handleDelete(i)}>Delete</button>
</div>

))}
</div>

<button onClick={handleTotal}>Total</button>

<h2>Total Fruits: {total}</h2>



</>
)
}

export default Task1