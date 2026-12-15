import React from "react";
import ReactDOM from "react-dom/client";

const Title=()=>(
  <h1>this is title</h1>
)
const HeadingComponent=()=>(
  <div>
    <h1>this is heading component</h1>
    {/* the way of using Component */}
    <Title />
    <Title></Title>
    {/* anyways the Title component is a js function we can access like this also */}
    {Title()}
    {/* we can also use the same component multiple times */}
    <Title />
    <Title />
  </div>
)
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent />);
