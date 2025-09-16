import { useEffect, useState } from "react"
import Navbar from "./Navbar"
import Productdetails from "./Productdetails"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Cart from "./Cart";

function App() {

  const [products, setProducts] = useState([])
  const [addToCart, setAddToCart] = useState([])

  useEffect(() => {
    let data = fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => {
        let value = data.map(prod => {
          return { ...prod, "isInCart": false }
        })
        setProducts(value)
      });
  }, [])

  let handleAddToCart = (prod) => {
    let checkProd = addToCart.some(item => item.id === prod.id)
    if (checkProd) {
      let data = addToCart.filter(item => item.id != prod.id);
      let res = products.map((item) => (prod.title === item.title ?
        { ...item, isInCart: false } : item
      ))
      setAddToCart(data)
      setProducts(res)
      console.log(products)
    } else {
      let data = products.map((item) => (prod.title === item.title ?
        { ...item, isInCart: true } : item
      ))
      let value = { ...prod, quantity: 1 }
      setAddToCart([...addToCart, value])
      setProducts(data)
    }
  }

  let handleDelete = (prod) => {
    let data = products.map((item) => (prod.title === item.title ?
      { ...item, isInCart: false } : item
    ))
    setProducts(data)
    setAddToCart(addToCart.filter((item) => item.id !== prod.id));
  }
  return <Router>
    <Navbar addToCart={addToCart.length} />
    <Routes>
      <Route
        path="/"
        element={<Productdetails products={products} handleAddToCart={handleAddToCart} />}
      />
      <Route path="/cart" element={<Cart addToCart={addToCart} handleDelete={handleDelete} />} />
    </Routes>
  </Router>
}

export default App
