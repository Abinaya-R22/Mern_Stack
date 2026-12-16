import { useNavigate } from "react-router-dom"

const Product=()=>{
    const navigate=useNavigate()

    const handleClicking=()=>{
       navigate(-1);

    }


    
    return(<>
    <div>
        <button onClick={handleClicking}>back to home </button>
    </div>



    </>)
}
export default Product