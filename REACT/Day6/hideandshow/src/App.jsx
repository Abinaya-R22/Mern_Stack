import  { useState } from "react";

const App = () => {

    const [show, setShow] = useState(false)

    return (
<>
  <h1>Password</h1>
<input type={show ? "text":"password"}/>
 <button onClick={() => setShow(!show)}>{show ? "Hide":"Show"}</button>            

           
</>
);
};

export default App
