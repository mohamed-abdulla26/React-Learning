import React from "react";
import ReactDOM from "react-dom/client";
//component composition=>injecting one component into another component
//curly braces are used beacause return keyword used in the function body


const Title=()=>{
  return <h1>this is title</h1>
}
//curly braces are not used because return keyword is not used in the function body
const HeadingComponent=()=>(
  <div>
    <Title />
    <h1>this is heading component</h1>
  </div>
)
const NormalFunctionalComponent=function(){
  <div>
    <Title />
    <h1>this is heading component</h1>
  </div>
}
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent />)