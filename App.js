import React from "react";
import ReactDOM from "react-dom/client";

//this is creating react element using jsx
const heading = (
  <h1 className="heading" tabIndex={5}>
    this is jsx element
  </h1>
);
//components
//class based component
//function component

//industrial way of writing function component
 const HeadingComponent=()=>{
  return <h1>this is heading component</h1>
 }
 //also write like this
 const HeadingComponent1=()=>(<h1>this is heading component 1</h1>);
 //and also like this
 const HeadingComponent2=()=><h1>this is heading component 2</h1>;
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
//rendering component
roo.render(<HeadingComponent />);