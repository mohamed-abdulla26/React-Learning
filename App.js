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
const restaurants = [
  {
    resName: "Bilal",
    cuisine: "North Indian",
    rate: 100,
  },
  {
    resName: "A2B",
    cuisine: "South Indian",
    rate: 150,
  },
  {
    resName: "SS Hyderabad",
    cuisine: "Hyderabadi Biryani",
    rate: 200,
  },
  {
    resName: "Domino's",
    cuisine: "Pizza",
    rate: 250,
  },
  {
    resName: "KFC",
    cuisine: "Fried Chicken",
    rate: 180,
  },
  {
    resName: "McDonald's",
    cuisine: "Burgers and Fast Food",
    rate: 220,
  },
  {
    resName: "Subway",
    cuisine: "Sandwiches",
    rate: 170,
  },
  {
    resName: "Saravana Bhavan",
    cuisine: "South Indian Vegetarian",
    rate: 120,
  },
  {
    resName: "Sangeetha",
    cuisine: "South Indian",
    rate: 130,
  },
  {
    resName: "Anjappar",
    cuisine: "Chettinad Cuisine",
    rate: 280,
  },
  {
    resName: "Dindigul Thalappakatti",
    cuisine: "Dindigul Biryani",
    rate: 300,
  },
  {
    resName: "Burger King",
    cuisine: "Burgers",
    rate: 190,
  },
  {
    resName: "Pizza Hut",
    cuisine: "Italian Pizza",
    rate: 260,
  },
  {
    resName: "Cream Stone",
    cuisine: "Ice Cream and Desserts",
    rate: 160,
  },
  {
    resName: "Ponnusamy",
    cuisine: "South Indian Non-Veg",
    rate: 240,
  },
];
//de structure inside props
// const Card = ({resData}=props) => {
const Card = ({ resName, cuisine, rate }) => {
  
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
    {/* this is fine but throw a warning like must need unique key */}
    {restaurants.map((restaurant)=><Card {...restaurant}/>)}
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
