// TODO: App file

import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./components/Home"
import Products from "./components/Products"
import NotFound from "./components/NotFound"
import About from "./components/About"
import Contact from "./components/Contact"
import ProductItem from "./components/ProductItem"

const App = () => {
    return (
        <>
            <Navbar />

            <div className="container-custom">
                <Routes>
                    <Route path="/" element={<Home />}></Route>
                    <Route path="/products" element={<Products />}></Route>

                    <Route path="/product-item/:id" element={<ProductItem />}>
                        <Route path="*" element={<ProductItem />} />
                    </Route>

                    <Route path="/about" element={<About />}></Route>
                    <Route path="/contact" element={<Contact />}></Route>
                    <Route path="*" element={<NotFound />}></Route>
                </Routes>
            </div>
        </>
    )
}

export default App

