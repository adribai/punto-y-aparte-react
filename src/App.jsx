import './App.css'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Contact from './pages/Contact'
import NotFound from "./pages/NotFound";
import { Routes, Route } from "react-router";
import useLibrary from './hooks/useLibrary'


function App() {

  const {books,addBook,removeBook,isBookAdded} = useLibrary();



    return (
      <>
        <Header />
        <Routes>
            <Route path="/" element={<Home addBook={addBook} isBookAdded={isBookAdded}/>}/>
            <Route path="/profile" element={<Profile books={books} removeBook={removeBook}/>}/>
            <Route path="/contact" element={<Contact/>}/>
            <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </>
    )
}

export default App

