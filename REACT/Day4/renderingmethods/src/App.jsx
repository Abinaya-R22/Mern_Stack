// Primitive rendering const App=()=>{

// const title="Abi" //String Rendering
// const number=456
// const isActive=true
// const isnull=1000





// return(<>
// <section>
//   <div>
  
//  {/* String Rendering */}
//  {title} is a hardworking and dedicated person who always tries to learn something new. 
//  {title} believes that learning is a continuous process and every day brings a new opportunity to improve. 
//  {title} enjoys reading books, learning programming, and exploring new technologies. 
//  {title} spends his free time practising coding and improving his technical knowledge. 
//  {title} likes creating websites and understanding how different applications work. 
//  {title} always tries to complete his work on time and maintain a positive attitude. 
//  {title} believes that patience, consistency, and hard work are important for success. 
//  {title} enjoys spending time with friends and family. {title} likes travelling, listening to music, 
//  and watching educational videos. {title} wants to become a successful software developer 
//  and build useful applications. {title} understands that mistakes are part of learning and 
//  tries to correct them. {title} practises communication skills to express his thoughts clearly. 
//  {title} enjoys solving problems and developing logical thinking. {title} believes that confidence 
//  comes from regular practice and proper preparation. {title} always looks for opportunities to 
//  improve his skills. {title} likes working independently as well as with a team. {title} understands 
//  the importance of time management and discipline. {title} tries to learn from every experience and 
//  become a better person. {title} never gives up easily when facing difficulties. 
//  {title} continues working towards his goals with confidence, dedication, and determination.

// {/* Number Rendering */}
// {number} is a beautiful number. {number} appears in many mathematical examples. 
// {number} is easy to remember. {number} can be divided into smaller numbers. {number} is an 
// interesting number for beginners. {number} helps students practise number recognition. {number} is useful 
// for learning JavaScript number methods. {number} can be converted into a string. {number} can be displayed 
// on a webpage. {number} is used in many coding exercises. {number} helps beginners understand numerical values. {number} is a simple number to practise with. 
// {number} makes number rendering easy to understand. {number} can be stored inside a variable. {number} can be used in mathematical calculations. 
// {number} is repeated throughout this paragraph for practising Find and Replace.

// </div>
// </section>
// <section>
// <div>
//   <h2>
//     {/* boolean rendering -ternary operator use pannirukkom*/} 
//   {isActive?"abi":"yakesh"}  
//   {isActive?<h4>this is page</h4>:<h4>this is not page</h4>}

//   {/* isactive vera epdi use pannalam */}

// <button>{isActive?"Dark":"Light"}</button>

// {/* inga logical And use pandrom   */}

// {isActive&&<p>This is para</p>}

// <button>{isnull??"newone"}</button>

//   </h2>
// </div>

// </section>

//   </>)
// }
// export default App


// Non Primitive Rendering

const App=()=>{

   const array=[1,2,3,4,5,6,7]

   const object=  { name: "Sanjai", age: 22, mark: 90 }

   const arrobj=[{ id: 1, name: "Rahul", age: 22, mark: 85 },
  { id: 2, name: "Priya", age: 21, mark: 92 },
  { id: 3, name: "Arun", age: 23, mark: 65 },
  { id: 4, name: "Divya", age: 22, mark: 78 },
  { id: 5, name: "Kumar", age: 24, mark: 95 }]

let filtering=[...arrobj]
filtering=filtering.filter((e)=>e.mark>90)
console.log(filtering);

// to find totalmark
const datas=filtering.reduce((a,c)=>a+c.mark,0)
console.log(datas);

const dataFind=filtering.find((e,i)=>i===1)
console.log(dataFind);



  return(<>
<div> 
{array.map((e,i)=>(
<div key={i+1}>
  <p>{e}</p>
  <button>{e}</button>
</div>

))}
</div>

<div>

<h2>{object.name}</h2>
<p>{object.age}</p>
<p>{object.mark}</p>
</div>

{/* <div> */}
  {/* we have id already so we can use that as unique value instead of index if we dont have unique element then we can use index  */}
{/* {arrobj.map((e)=>(
<div key={e.id}>
 <h2>{e.name}</h2>
<p>{e.age}</p>
<p>{e.mark}</p>
</div>
))} */}
{/* </div> */}


 <div>
{filtering.map((e)=>(
<div key={e.id}>
 <h2>{e.name}</h2>
<p>{e.age}</p>
<p>{e.mark}</p>
</div>
))}
 </div>

<h2>{datas}</h2>
<div>
  <h2>{dataFind.name}</h2>
  <p>{dataFind.id}</p>
  <p>{dataFind.mark}</p>
  <p>{dataFind.age}</p>

</div>

  
  </>)
}
export default App