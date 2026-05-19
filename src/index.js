import React from "react";
import ReactDom from "react-dom/client";
import "./index.css";


function App(){
    return <div className="container">
        <Header></Header>
        <Menu></Menu>
        <Footer></Footer>
    </div> 
    
}

const root = ReactDom.createRoot(document.getElementById("root"));
root.render(
<React.StrictMode>
    <App />

</React.StrictMode>);


const pizzaData = [
    {
      name: "Focaccia",
      ingredients: "Bread with italian olive oil and rosemary",
      price: 6,
      photoName: "pizzas/focaccia.jpg",
      soldOut: true,
    },
    {
      name: "Pizza Margherita",
      ingredients: "Tomato and mozarella",
      price: 10,
      photoName: "pizzas/margherita.jpg",
      soldOut: false,
    },
    {
      name: "Pizza Spinaci",
      ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
      price: 12,
      photoName: "pizzas/spinaci.jpg",
      soldOut: false,
    },
    {
      name: "Pizza Funghi",
      ingredients: "Tomato, mozarella, mushrooms, and onion",
      price: 12,
      photoName: "pizzas/funghi.jpg",
      soldOut: false,
    },
    {
      name: "Pizza Salamino",
      ingredients: "Tomato, mozarella, and pepperoni",
      price: 15,
      photoName: "pizzas/salamino.jpg",
      soldOut: true,
    },
    {
      name: "Pizza Prosciutto",
      ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
      price: 18,
      photoName: "pizzas/prosciutto.jpg",
      soldOut: false,
    },
  ];
  
function Header(){
    return <header className="header">
            <h1> The Pizza App Co.</h1>
    </header>
    
}

function Menu(){
    const pizzas = pizzaData;
    const numPizza = pizzas.length;
    return <main  className="menu">
        <h2>OUR MENU</h2>
           { numPizza>0 ?<><p>
            Authentic Italian cuisine. 6 creative dishes to choose from. All
            from our stone oven, all organic, all delicious.
          </p>
          <ul className="pizzas">
                {pizzaData.map((pizza)=>(<Pizza pizzaObj={pizza} key={pizza.name}/>))}
            </ul></>:(<p>We're stillworking on our menu. Please come back later:</p>)}
            {/* <Pizza name="Pizza Spinaci" ingrident ="Tomato, mozarella, spinach, and ricotta cheese" imgName="pizzas/spinaci.jpg" price = {19}></Pizza>
            <Pizza name = "Pizza Funghi" ingrident = "Tomato, mozarella, mushrooms, and onion" imgName="pizzas/funghi.jpg" price={99}></Pizza> */}
           </main>
   
}
function Pizza({pizzaObj}){
    return <li className={`pizza ${pizzaObj.soldOut? "sold-out":""}`}>
            <img  src={pizzaObj.photoName}  alt={pizzaObj.name}/>
                <div>
                    <h3>{pizzaObj.name}</h3>
                    <p>{pizzaObj.ingredients}</p>
                    <span>just ₹{pizzaObj.price +100}*</span>
                </div>
            
          </li> 
    
            
}


function Footer(){
    // const  hour =new Date().getHours();
    const hour = 1;
    const openHours = 10;
    const closeHours = 24;
    const isOpen = (hour >=openHours&& hour <=closeHours ? true : false);  
   
    return <footer className="footer">{isOpen?(<Order openHours={openHours} closeHours={closeHours} />):
    (<p>We're happy to welcome you between {openHours} to {closeHours}</p>)}
        <p>* without  GST</p>
    </footer>
}
         
function Order({openHours,closeHours}){
    return <div className="order">
             <h3>For this time 
              { new Date().toLocaleTimeString()} shop is open our shop timing isbetween morning  {openHours} to night 
             {closeHours}</h3>
    </div>
}





