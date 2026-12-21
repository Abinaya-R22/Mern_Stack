// Task 4 – User Profile Management
// Initial state:

// const [user, setUser] = useState({
//   name: "Bala",
//   age: 22,
//   city: "Chennai"
// });
// Requirements
// Add an email property.
// Update the name.
// Update the age.
// Delete the city property.
// Update multiple properties simultaneously.
// Display the updated object.

import { useState } from "react";

const Task4 = () => {

const [user, setUser] = useState({
name: "Abi",
age: 22,
city: "Chennai"
});

// Add email property
const handleAdd = () => {
setUser((p) => ({ ...p, email: "abi@gmail.com" }));
};

// Update name
const handleName = () => {
setUser((p) => ({ ...p, name: "Yakesh" }));
};


// Update age
const handleAge = () => {
setUser((p) => ({ ...p, age: 25 }));
};

// Delete city property
const handleDelete = () => {
setUser((p) => {
const { city,...e } = p
return e

});
};


// Update multiple properties
const handleMultiple = () => {
setUser((p) => ({ ...p,
name:"Sanjai",
age:25,
city:"Bangalore"
}));

};


return (
<>
<div>
<h2>User Profile</h2>
<p>Name: {user.name}</p>
<p>Age: {user.age}</p>
{user.city && <p>City: {user.city}</p>}
{user.email && <p>Email: {user.email}</p>}

</div>

<button onClick={handleAdd}>Add Email</button>
<button onClick={handleName}>Update Name</button>
<button onClick={handleAge}>Update Age</button>
<button onClick={handleDelete}>Delete City</button>
<button onClick={handleMultiple}>Update Multiple</button>


</>
);
};

export default Task4
