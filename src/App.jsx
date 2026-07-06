import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import AddUser from './pages/AddUser'
import EditUser from './pages/EditUser'
import NotFound from './pages/NotFound'

function App() {

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/add-user" element ={<AddUser />}></Route>
        <Route path="/edit-user/:id" element={<EditUser />}></Route>
        <Route path="*" element={<NotFound/ >}></Route>
      </Routes>
    </div>
  )
}

export default App
