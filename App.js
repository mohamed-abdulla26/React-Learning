import React from "react";
import ReactDOM from "react-dom/client";

//creating food delivery app
//required components
// app layout
// header
// -logo
// -nav items
// body
// search bar
// card container
// cards
// footer
// copyright info
// scial links
const Logo = () => (
  <div>
    <img
      src="https://thumbs.dreamstime.com/b/food-delivery-logo-template-vector-icon-illustration-170869600.jpg?w=768"
      alt="food app logo"
      className="logo"
    ></img>
  </div>
);
const NavItems = () => (
  <div className="navbar">
    <ul>
      <li>Home</li>
      <li>About</li>
      <li>Contact</li>
      <li>Cart</li>
    </ul>
  </div>
);
const Header = () => {
  return (
    <div className="header">
      <Logo />
      <NavItems />
    </div>
  );
};
const SearchBox = () => (
  <div className="search">
    <div className="search-box">
      <input placeholder="search the dish" />
      <button>search</button>
    </div>
  </div>
);
const restuarant = {
  resName: "bilal",
  cuisine: "north indian food",
  rate: 100,
};
//de structure inside props
// const Card = ({resData}=props) => {
const Card = ({resData}) => {
  
  const { resName, cuisine, rate } = resData;
  return (
    <div className="card">
      <img
        src="https://img.magnific.com/premium-photo/kacchi-biryani-restaurant-table_961875-414587.jpg?semt=ais_hybrid&w=740&q=80"
        alt="food item"
      />
      <h1>{resName}</h1>
      <h2>{cuisine}</h2>
      <p>{rate}</p>
    </div>
  );
};
const CardContainer = () => (
  <div className="card-container">
    <Card resData={restuarant} />
  </div>
);
const Body = () => (
  <div>
    <SearchBox />
    <CardContainer />
  </div>
);
const AppLayout = () => {
  return (
    <div>
      <Header />
      <Body />
    </div>
  );
};
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);
