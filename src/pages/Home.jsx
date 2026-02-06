import React from 'react'
import Hero from '../components/Hero'
import About from '../components/About'
import Key from '../components/Key'
import Industry from '../components/Industry'
import Chooes from '../components/Chooes'
import Footer from '../components/Footer'
import Header from '../components/Header'

const Home = () => {
  return (
    <>
        <Header/>
        <Hero/>
        <About/>
        <Key/>
        <Industry/>
        <Chooes/>
        <Footer/>
    </>
  )
}

export default Home