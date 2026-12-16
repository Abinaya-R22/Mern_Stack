import { useNavigate } from "react-router-dom"

const Home=()=>{
    const navigation=useNavigate()
    const handleClick=()=>{
        navigation("/Product")
    }
return(<>

<div>
<button onClick={handleClick}>click to next page</button>
</div>

</>)
}
export default Home