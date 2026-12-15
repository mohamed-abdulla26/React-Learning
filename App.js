import React from "react";
import ReactDOM from "react-dom/client";

const number = 1000;

const reactElement = <p>this is react element in jsx</p>;
const Component = () => {
  return (
    <div>
      <h1>this is component</h1>
      {/* we can use java script variable inside jsx */}
      {number}
      {/* we can also do calculation number inside jsx */}
      {10 + 100}
      {/* and also log the console inside jsx */}
      {console.log("hi")}
      {/* we can also use react element inside the jsx */}
      {reactElement}
      <h2>this is component</h2>
    </div>
  );
};
// we can use the component inside the react element also
const reactElementDiv = (
  <div>
    <h1>this is react element out of jsx</h1>
    <Component />
  </div>
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Component />);
root.render(reactElementDiv);
