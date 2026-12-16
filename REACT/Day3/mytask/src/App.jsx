import ActionButton from "./components/ActionButton"
import Cards from "./components/Cards"

const App=()=>{
  return(<>

  <div className="flex flex-col gap-4 p-4" >
  <Cards title="Student Details">
    <p>Name: Abinaya</p>
    <p>Course: Full Stack Development</p>
  </Cards>


  <Cards title="Class Timing">
    <p>12 PM to 2 PM</p>
  </Cards>
  </div>
<ActionButton variant="primary">Save</ActionButton>

<ActionButton variant="danger">Delete</ActionButton>

  </>)

}
export default App