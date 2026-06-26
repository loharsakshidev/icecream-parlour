import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Products from './components/Products'
import Navbar from './components/Navbar'
import TodaysOffer from './pages/TodaysOffer'
import StoreLocator from './pages/StoreLocator'
import Franchies from './pages/Franchies'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import IcecreamDetail from './components/IcecreamDetailPage'


function App() {

 
const products = [
  {
    id: 1,
    name: "Vanilla Delight",
    ingreat: "Creamy Vanilla",
    price: 99,
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371"
  },
  {
    id: 2,
    name: "Chocolate Heaven",
    ingreat: "Rich Chocolate",
    price: 119,
    image: "https://content.jdmagicbox.com/comp/def_content_category/the-chocolate-heaven-11978983-di6hpuc1hi.jpg"
  },
  {
    id: 3,
    name: "Strawberry Bliss",
    ingreat: "Fresh Strawberry",
    price: 109,
    image: "https://tiimg.tistatic.com/fp/1/007/836/mouth-watering-delicious-taste-sweet-hygienically-prepared-strawberry-fruit-ice-cream-417.jpg"
  },
  {
    id: 4,
    name: "Mango Magic",
    ingreat: "Alphonso Mango",
    price: 129,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGQcSCRcfJgSvbGEO2L0kk9FkY2ooPe1196r6lx4QUHMjOQi63lM7yQGw&s=10"
  },
  {
    id: 5,
    name: "Butterscotch Crunch",
    ingreat: "Crunchy Caramel Bits",
    price: 119,
    image: "https://www.cookwithmanali.com/wp-content/uploads/2014/11/Indian-Butterscotch-Ice-Cream-No-Churn.jpg"
  },
  {
    id: 6,
    name: "Black Currant Dream",
    ingreat: "Black Currant Flavor",
    price: 139,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi_vMAx4WjJMi6C10-NWMJkgQT7NjPyU4gS4rrtn3g0A&s=10"
  },
  {
    id: 7,
    name: "Pista Royale",
    ingreat: "Premium Pistachio",
    price: 149,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBIqa7ESFQac3sRpY88UuBmRAALOD2JKaSpWjIi3IxGg&s=10"
  },
  {
    id: 8,
    name: "Kesar Kulfi",
    ingreat: "Saffron & Milk",
    price: 159,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4C8oaiQ6Vp4T7PEJaDjcnxQd4gnNfwY4JoNkHqePD1kM0RgPniAF4Vq0&s=10"
  },
  {
    id: 9,
    name: "Cookie & Cream",
    ingreat: "Chocolate Cookies",
    price: 149,
    image: "https://images.unsplash.com/photo-1514849302-984523450cf4"
  },
  {
    id: 10,
    name: "Rainbow Scoop",
    ingreat: "Mixed Fruit Flavors",
    price: 169,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTEezC7EpbmkfkzGGgttPvLtgjFQt2hQYMF_XUdpf5SbtjQgRo_KXoNO6G&s=10"
  },
  {
    id: 11,
    name: "Blueberry Burst",
    ingreat: "Fresh Blueberries",
    price: 179,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxdYtYfV6-vkWbsIC5ILYfghEVdrNJzwaCMnd_8IgvpOjlFTG3P9r2v-_R&s=10"
  },
  {
    id: 12,
    name: "Mint Choco Chip",
    ingreat: "Mint & Chocolate Chips",
    price: 189,
    image: "https://static.toiimg.com/thumb/56934803.cms?imgsize=301971&width=800&height=800"
  }
];
  return (
   
<BrowserRouter>
      <Header />
      <Navbar />


    

<Routes>
        <Route path='/' element={<Products products={products}></Products>}></Route>

        <Route path='/offer' element={<TodaysOffer />}> </Route>

        <Route path='/store-loc' element={<StoreLocator />}></Route>
        {/* <Franchies /> */}
        <Route path='/franchies' element={<Franchies />}></Route>

        <Route path='/details/:ID' element={<IcecreamDetail  products={products} />}></Route>

      </Routes>

      <Footer></Footer>
      </BrowserRouter>
    
       
  )
}

export default App