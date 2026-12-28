import {Routes,Route} from "react-router-dom"
import DashBoard from "../components/DashBoard"
import Login from "../components/Login"
import Register from "../components/Register"

const AppRoutes = () => {
  return (
<>
<Routes>

<Route path="/" element={<Register/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/dashboard" element={<DashBoard/>}/>

</Routes>
</>
  )
}

export default AppRoutes