import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Navbar from './components/Navbar'
import Manager from './components/Manager'
import Footer from './components/Footer'
import Login from './components/Login'
import Signup from './components/Signup'

function App() {


  return (
    <>
    <BrowserRouter>
      <Navbar/>
      <div className='min-h-[86.7vh]'>
      <Routes>
        <Route path="/" element={<Manager />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      </div>
      <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
