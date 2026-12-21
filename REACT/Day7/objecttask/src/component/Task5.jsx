// Task 5 – Product Management
// Initial state:

// const [product, setProduct] = useState({
//   name: "Laptop",
//   price: 45000,
//   stock: 10
// });
// Requirements
// Add a brand property.
// Update the product price.
// Increase stock by 1.
// Decrease stock by 1.
// Apply a 10% discount.
// Delete the brand property.
// Prevent negative stock.


import { useState } from "react";

const Task5 = () => {
  
const [product, setProduct] = useState({
    name: "Laptop",
    price: 45000,
    stock: 10
  });


// Add brand property
const handleAdd = () => {
setProduct((p) => ({ ...p, brand: "Dell" }));
};


// Update product price
const handleUpdate = () => {
setProduct((p) => ({ ...p, price: 50000 }));
};

// Increase stock by 1
const handleIncrease = () => {
setProduct((p) => ({ ...p, stock: p.stock + 1 }));
};

// Decrease stock by 1
const handleDecrease = () => {
setProduct((p) => ({...p,stock: p.stock > 0 ? p.stock - 1 : 0}));
};


// Apply 10% discount
const handleDiscount = () => {
setProduct((p) => ({...p, price: p.price - (p.price * 10 / 100)}));
 
};


// Delete brand property
const handleDelete = () => {
setProduct((p) => {
const { brand, ...e } = p;
return e;
});
};

return (
<>
<div>

<h2>Product Details</h2>
<p>Name: {product.name}</p>
<p>Price: {product.price}</p>
<p>Stock: {product.stock}</p>
{product.brand && <p>Brand: {product.brand}</p>}

</div>
<button onClick={handleAdd}>Add Brand</button>
<button onClick={handleUpdate}>Update Price</button>
<button onClick={handleIncrease}>Increase Stock</button>
<button onClick={handleDecrease}>Decrease Stock</button>
<button onClick={handleDiscount}>10% Discount</button>
<button onClick={handleDelete}>Delete Brand</button>


</>
  );


}

export default Task5