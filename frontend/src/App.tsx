import { Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Book from "./pages/Book"
import Register from "./pages/Register"
import Login from "./pages/Login"
import Profile from "./pages/Profile"
import Catalog from "./pages/Catalog"

import HomeEng from "./pages/english/HomeEng"
import BookEng from "./pages/english/BookEng"
import RegisterEng from "./pages/english/RegisterEng"
import LoginEng from "./pages/english/LoginEng"
import ProfileEng from "./pages/english/ProfileEng"
import CatalogEng from "./pages/english/CatalogEng"

const App = () => {
  return (
    <>
      <Routes>
        {/* Русская версия */}
        <Route path="/" element={ <Home /> } />
        <Route path="/book/:id" element={ <Book /> } />
        <Route path="/reg" element={ <Register /> } />
        <Route path="/log" element={ <Login /> } />
        <Route path="/profile" element={ <Profile /> } />
        <Route path="/catalog" element={ <Catalog /> } />

        {/* Английская версия */}
        <Route path="/eng" element={ <HomeEng />} />
        <Route path="/book-eng/:id" element={ <BookEng /> } />
        <Route path="/reg-eng" element={ <RegisterEng /> } />
        <Route path="/log-eng" element={ <LoginEng /> } />
        <Route path="/profile-eng" element={ <ProfileEng /> } />
        <Route path="/catalog-eng" element={ <CatalogEng /> } />
      </Routes>
    </>
  )
}

export default App