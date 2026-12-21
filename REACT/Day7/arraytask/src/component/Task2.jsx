// Task 2 – Number Management
// Initial state:
// const [numbers, setNumbers] = useState([
//   10, 20, 30, 40, 50
// ]);
// Requirements
// Add a new number.
// Increase all numbers by 10.
// Update a selected number.
// Delete all even numbers.
// Display the sum of all numbers.
// Reset the array.
// Concepts: map(), filter(), reduce(), conditional operations.




import { useState } from "react";

const Task2 = () => {

const [numbers, setNumbers] = useState([10, 20, 30, 40, 50]);
const [newNumber, setNewNumber] = useState("");
const [total, setTotal] = useState(0);

// Add a new number

const handleAdd = () => {
setNumbers((p) => [...p, Number(newNumber)]);
setNewNumber("");
}

// Increase all numbers by 10
 
const handleIncrease = () => {
const copy = [...numbers];
const updatedata = copy.map((e) => e + 10);
setNumbers(updatedata);
};

// Update selected number
const handleUpdate = (userid) => {
const copy = [...numbers];
const updatedata = copy.map((e, i) =>i == userid ? e + 100 : e);
setNumbers(updatedata);
};

// Delete all even numbers
const handleDelete = () => {
setNumbers((p) =>[...p].filter((e) => e % 2 !== 0));
};


// Sum of all numbers
const handleTotal = () => {
const copy = [...numbers];
const datas = copy.reduce((a,c) => a+c, 0);
setTotal(datas);
};


// Reset array
const handleReset = () => {
setNumbers([10, 20, 30, 40, 50]);
setTotal(0);
};

return ( <>

<input type="number" value={newNumber} placeholder="Enter number" 
onChange={(e) => setNewNumber(e.target.value)}/>

<button onClick={handleAdd}>Add</button>
<button onClick={handleIncrease}>Increase</button>
<button onClick={handleDelete}>Delete Even Numbers</button>
<button onClick={handleTotal}>Sum</button>
<button onClick={handleReset}>Reset</button>

<div>
{numbers.map((e, i) => (
<div key={i}>
<h2>{e}</h2>
<button onClick={() => handleUpdate(i)}>Update</button>
</div>
))}
</div>
<h2>Total Sum: {total}</h2>
</>
  );
};

export default Task2
