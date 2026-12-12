import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './components/Hero'
import SearchBar from './components/SearchBar'


function App() {
    return (
      <>
        <Header />
        <Hero />
        <SearchBar />
        <Footer />
      </>
    )
}

export default App

