import Home from "./pages/Home"
import { Routes, Route, useNavigate } from "react-router-dom"
import Login from "./pages/Login"
import Player from "./pages/Player"
import { onAuthStateChanged } from "firebase/auth"
import { useEffect } from "react"
import { auth } from "./firebase"
import { ToastContainer,  } from 'react-toastify';
import Test from "./pages/Test"


const App = () => {

  const navigate = useNavigate();

  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      if (user) {
        navigate('/')
      } else {
        navigate('/login')
      }
    })
  }, [])

  return (
    <div>

      <ToastContainer theme="dark" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/play/:id" element={<Player />} />
        <Route path="/test" element={<Test />} />
      </Routes>
    </div>
  )
}

export default App