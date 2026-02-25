import { Routes, Route } from "react-router-dom";
import Navbar from "./navbar";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import Home from "./home";
import PopularFoods from "./PopularFoods";
import HotPizza from "./HotPizza";
import Footer from "./footer";
import Food from "./food";
import Cart from "./cart";
import { CartProvider } from "./CartContext";
import Contact from "./contact";
import PaymentFormPage from "./paymentForm";
import Login from "./login";
import Signup from "./signup";
import Image from "./image";
const App = () => {
  return (
    <>
     
    <BrowserRouter>
   
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home></Home>} />
        <Route path="/PopularFoods" element={<PopularFoods></PopularFoods>}></Route>
        <Route path="/HotPizza" element={<HotPizza></HotPizza>}></Route>
        <Route path="/contact" element={<Contact></Contact>}></Route>
        <Route path="/food" element={<Food></Food>}></Route>
        <Route path="/cart" element={<Cart></Cart>}></Route>
        <Route path="/CartContext" element={<CartProvider></CartProvider>}></Route>
        <Route path="/footer" element={<Footer></Footer>}></Route>
        <Route path="/paymentForm" element={<PaymentFormPage></PaymentFormPage>}></Route>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/signup" element={<Signup></Signup>}></Route>
        <Route path="/image" element={<Image></Image>}></Route>
        {/* <Route path="/food" element={<h1>Food</h1>} />
        <Route path="/cart" element={<h1>Cart</h1>} />
        <Route path="/contact" element={<h1>Contact</h1>} />
         */}
      </Routes>
      
      </BrowserRouter>
    </>
  );
};

export default App;
