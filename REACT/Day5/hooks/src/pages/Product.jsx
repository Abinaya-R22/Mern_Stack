import { useNavigate } from "react-router-dom"

const Product=()=>{
    const navigate=useNavigate()

    const handleClicking=()=>{
       navigate(-1);

    }


    
    return(<>
    <div>
        <button onClick={handleClicking} className="bg-blue-700 w-30 mx-10 rounded-lg p-2 mt-3">back to home </button>
    </div>



    </>)
}
export default Product