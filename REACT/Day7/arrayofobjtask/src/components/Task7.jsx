// Task 7 – Student Management System
// Initial state:

// const [students, setStudents] = useState([
//   { id: 1, name: "Bala", marks: 80 },
//   { id: 2, name: "Arun", marks: 65 },
//   { id: 3, name: "Priya", marks: 90 }
// ]);
// Requirements
// Add a new student using input fields.
// Update student name and marks.
// Delete a student using ID.
// Increase all students' marks by 5, up to 100.
// Display students who scored above 75.
// Display the total student count.
// Concepts: map(), filter(), spread operator, ID-based updates.



import { useState } from 'react'

const Task7 = () => {

const [students, setStudents] = useState([
{ id: 1, name: "Bala", marks: 80 },
{ id: 2, name: "Arun", marks: 65 },
{ id: 3, name: "Priya", marks: 90 }
]);

  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [updateId, setUpdateId] = useState("");
  const [updateName, setUpdateName] = useState("");
  const [updateMarks, setUpdateMarks] = useState("");

  // Add student
const handleAdd = () => {
  setStudents((p) => [
    ...p,
    {
      id: p.length + 1,
      name: name,
      marks: Number(marks)
    }
  ]);
};
// Update student name and marks
const handleUpdate = () => {
setStudents((p) =>p.map((e) =>e.id === Number(updateId)?{...e,name: updateName,
    marks: Number(updateMarks) } : e ) );
setUpdateId("");
setUpdateName("");
setUpdateMarks("");
}

// Delete student using ID
const handleDelete = (id) => {
setStudents((p) => p.filter((e) => e.id !== id));
}

// Increase all marks by 5, maximum 100
const handleIncrease = () => {
setStudents((p) => p.map((e) => ({...e, marks: Math.min(e.marks + 5, 100)})));
  };

// Display students who scored above 75
const filteredStudents = students.filter((e) => e.marks > 75);

return (
<div>
<h2>Student Management System</h2>

<h3>Add Student</h3>
<input type="text" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)}/>
<input type="number" placeholder="Enter marks" value={marks} onChange={(e) => setMarks(e.target.value)}/>

<button onClick={handleAdd}>Add Student</button>

<h3>Update Student</h3>
<input type="number" placeholder="Enter student ID"  value={updateId} onChange={(e) => setUpdateId(e.target.value)}/>
<input type="text" placeholder="Enter new name" value={updateName} onChange={(e) => setUpdateName(e.target.value)}/>
<input type="number" placeholder="Enter new marks"value={updateMarks} onChange={(e) => setUpdateMarks(e.target.value)}/>
<button onClick={handleUpdate}>Update Student</button>

<h3>All Students</h3>

{students.map((e) => (
<div key={e.id}>
<p>ID: {e.id}</p>
<p>Name: {e.name}</p>
<p>Marks: {e.marks}</p>
<button onClick={() => handleDelete(e.id)}>Delete</button>
</div>
))}

<button onClick={handleIncrease}>Increase All Marks by 5</button>

<h3>Students Scoring Above 75</h3>
{filteredStudents.map((e) => (
<p key={e.id}>{e.name} - {e.marks}</p>))}

<h3>Total Student Count: {students.length}</h3>

</div>

  );
}



export default Task7