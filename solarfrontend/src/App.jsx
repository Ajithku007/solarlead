import Leadform from "./components/leadform"
import Navbar from "./components/Navbar"
import Homepage from "./pages/Homepage"
import { Routes,Route, BrowserRouter } from 'react-router-dom'

function App() {
  return (
    
    <div>
      
     

     <BrowserRouter>
     <Navbar />
     <Routes>
      <Route path="/" element={<Homepage/>}></Route>
      <Route path="add/" element={<Leadform/>}></Route>
     </Routes>
    </BrowserRouter>
      
    </div>
    
  )
}

export default App