import { useState } from 'react'
const App=()=>{
  const [count, setCount] = useState(0)
  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  }

  const handleDecrement = () => {
    setCount((prevCount) => prevCount - 1);
  }

  const handleReset = () => {
    setCount(0);
  }

return(<>

<div>
<p>{count}</p>
<button onClick={handleIncrement}>Increment</button>
<button onClick={handleDecrement}>Decrement</button>
<button onClick={handleReset}>Reset</button>




</div>







</>)
}
export default App


