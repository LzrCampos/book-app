import { useState } from 'react'
import { Routes,Route, Link } from "react-router-dom";
import BookPage from './pages/BookPage.jsx';
import EditPage from './pages/editBookPage.jsx';
import CreateBookPage from './pages/CreateBookPage.jsx';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div >
      <nav className="bg-gray-200 p-4 mb-6">
        <div className ="container mx-auto p-2">
           <Link to="/"><h2 className="text-gray-900 text-2xl font-bold">Livraria Online</h2></Link>
        </div>
      </nav>
      <Routes>
        <Route index element={<BookPage/>}></Route>
        <Route path="/create" element={<CreateBookPage/>}></Route>
        <Route path="/editBook/:id" element={<EditPage/>}></Route>
      </Routes>
    </div>
  )
}

export default App
