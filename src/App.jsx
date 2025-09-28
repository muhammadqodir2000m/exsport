import React from 'react'
import "./assets/i18n.js/i18n"
import Header from './companents/Header/Header'
import Hero from './companents/Hero/Hero'
import Box from './companents/Box/Box'
import Section from './companents/Section/Section'
import About from './companents/About/About'
import Pages from './companents/Pages/Pages'
import Content from './companents/Content/Content'
import Wrap from './companents/Wrap/Wrap'
import Styles from './companents/Styles/Styles'
import Footer from './companents/Footer/Footer'
const App = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <Box/>
      <Section/>
      <About/>
      <Pages/>
      <Content/>
      <Wrap/>
      <Styles/>
      <Footer/>
    </div>
  )
}

export default App