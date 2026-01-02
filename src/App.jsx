import React from 'react'
import NavBar from './components/NavBar/Navbar'
import Footer from './components/Footer'
import Body from './components/Body'


const App = () => {
  return (
    <>
      <NavBar links={[
        { text: "Home", href: "#" },
        { text: "About", href: "#" },
        { text: "Contact", href: "#" }
      ]} />

      <Body/>
      <Footer Footerlinks={[
        { text: "Privacy Policy", href: "#" },
        { text: "Terms of Service", href: "#" },
        { text: "Help", href: "#" }
      ]}/>
    </>
  )
}

export default App