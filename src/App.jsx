import Footer from './pages/Footer'
import Header from './pages/Header'
import { Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import Contact from './pages/Contact'
import Signup from './pages/Signup'
import Signin from './pages/Signin'
import Cart from './pages/Cart'
import Product from './pages/Product'
import AdminPannel from './pages/AdminPannel'





function App() {
  return (
    <>
    <Header/>
    <Routes>
       <Route path='/'element={<Home/>}/>
       <Route path='/collection'element={<Collection/>}/>
       <Route path='/about'element={<About/>}/>
       <Route path='/contact'element={<Contact/>}/>
       <Route path='/signup'element={<Signup/>}/>
       <Route path='/signin'element={<Signin/>}/>
       <Route path='/cart'element={<Cart/>}/>
       <Route path='/product/:id'element={<Product/>}/>
       <Route path='/add'element={<AdminPannel/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
