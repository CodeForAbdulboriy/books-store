import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Book from "./pages/Book"

import HomeEng from "./pages/english/HomeEng"
import BookEng from "./pages/english/BookEng"

const App = () => {
  return (
    <>
      <Routes>
        {/* Русская версия */}
        <Route path="/" element={ <Home /> } />
        <Route path="/book/:id" element={ <Book /> } />

        {/* Английская версия */}
        <Route path="/eng" element={ <HomeEng />} />
        <Route path="/book-eng/:id" element={ <BookEng /> } />
      </Routes>
    </>
  )
}

export default App