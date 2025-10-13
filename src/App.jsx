import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar'
import Home from './Home'
import Serve from './Serve'
import About from './About'
import Contact from './Contact'
import Galery from './Galery'
import Footer from './Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
   <Navbar />
   <Home />
   <Serve />
   <About />
   <Contact />
   <Galery />
   <Footer />
   </div>
  )
}

export default App
