import React from "react";
import ReactDOM from "react-dom/client";

//some api might return malicious data ,hacker can inject the script in our app
//that is called cross site scripting,but no worries jsx sanitizing al the code
//never consume the malicious data blindly
const response="assume this as malicious data"
const HeadingComponent=()=>(
  <div>
   {response}
  </div>
)
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent />);
