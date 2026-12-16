import { useNavigate } from "react-router-dom"

const Home=()=>{
    const navigation=useNavigate()
    const handleClick=()=>{
        navigation("/product")
    }
return(<>

<div>
<button onClick={handleClick} className="bg-blue-700 w-50 mx-10 rounded-lg p-2 mt-3">click to next page</button>
</div>

</>)
}
export default Home