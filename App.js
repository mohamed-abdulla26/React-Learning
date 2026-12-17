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
    id: 1,
    resName: "Bilal",
    cuisine: "North Indian",
    rate: 100,
  },
  {
    id: 2,
    resName: "A2B",
    cuisine: "South Indian",
    rate: 150,
  },
  {
    id: 3,
    resName: "SS Hyderabad",
    cuisine: "Hyderabadi Biryani",
    rate: 200,
  },
  {
    id: 4,
    resName: "Domino's",
    cuisine: "Pizza",
    rate: 250,
  },
  {
    id: 5,
    resName: "KFC",
    cuisine: "Fried Chicken",
    rate: 180,
  },
  {
    id: 6,
    resName: "McDonald's",
    cuisine: "Burgers and Fast Food",
    rate: 220,
  },
  {
    id: 7,
    resName: "Subway",
    cuisine: "Sandwiches",
    rate: 170,
  },
  {
    id: 8,
    resName: "Saravana Bhavan",
    cuisine: "South Indian Vegetarian",
    rate: 120,
  },
  {
    id: 9,
    resName: "Sangeetha",
    cuisine: "South Indian",
    rate: 130,
  },
  {
    id: 10,
    resName: "Anjappar",
    cuisine: "Chettinad Cuisine",
    rate: 280,
  },
  {
    id: 11,
    resName: "Dindigul Thalappakatti",
    cuisine: "Dindigul Biryani",
    rate: 300,
  },
  {
    id: 12,
    resName: "Burger King",
    cuisine: "Burgers",
    rate: 190,
  },
  { id: 13, resName: "Pizza Hut", cuisine: "Italian Pizza", rate: 260 },
  {
    id: 14,
    resName: "Cream Stone",
    cuisine: "Ice Cream and Desserts",
    rate: 160,
  },
  {
    resName: "Ponnusamy",
    cuisine: "South Indian Non-Veg",
    rate: 240,
    id: 15,
  },
];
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
    {/* solving warning of must have unique key 
    usig key is important ,beacause it helps React to identify which items have changed, are added, or are removed 
    otherwise, React won't know which items have changed and will re-render the entire list */}
    {restaurants.map((restaurant) => (
      <Card key={restaurant.id} {...restaurant} />
    ))}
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
