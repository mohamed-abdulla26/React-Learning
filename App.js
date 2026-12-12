import React from "react";
import ReactDOM from "react-dom/client";

//this is creating element using react
const heading = React.createElement(
  "h1",
  { id: "heading" },
  "this is react element",
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);

//this is creating react element using jsx
const jsxHeading = <h1>this is jsx element</h1>;
root.render(jsxHeading);
