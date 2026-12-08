import React from "react";
import ReactDOM from "react-dom/client";
const heading = React.createElement("h1", {}, "welcome to react");
// console.log(heading);
//in the end of the day React.createElement return just an object which looks like this
// {
//     "type": "h1",
//     "key": null,
//     "ref": null,
//     "props": {
//         "children": "welcome to react"
//     },
//     "_owner": null,
//     "_store": {}
// }
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);

//lets created more complecated react element like this
{
  /* <div id="parent">
    <div id="child">
        <h1>this is react element</h1>
    </div>
</div> */
}

const elements = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "div",
    { id: "child" },
    React.createElement("h1", {}, "this is react multiple element"),
  ),
);
root.render([heading, elements]); //multiple render

//let's see how to create sibling element using react([]-can use this for combine elelements)

const siblingElement = React.createElement("div", { id: "parentOFSiblings" }, [
  React.createElement(
    "div",
    { id: "child 1" },
    React.createElement("p", {}, "hi i am child1's son"),
  ),
  React.createElement(
    "div",
    { id: "child 2" },
    React.createElement("p", {}, "hi i am child2's son"),
  ),
]);
root.render([heading, elements, siblingElement]);
