import Header from "./Header";
import './App.css'
import Product from "./Product";
import { useDispatch } from "react-redux";
import { clearAllItems, removeItem } from "./redux/slice";
import { BrowserRouter, Route, Routes } from "react-router";
import CartList from "./CartList";
function App() {
  const dispatch = useDispatch()
  return (
    <>
      <BrowserRouter>
        <Header />
      
        <Routes>
          <Route path="/" element={<Product/>}></Route>
          <Route path="/cart" element={<CartList/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
