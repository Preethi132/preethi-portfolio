import React from 'react'
import './App.css'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import HomePageComponent from './components/homePageComponent/homePageComponent'
import AboutPageComponent from './components/AboutPageComponent/AboutPageComponent'
import ProjectPageComponent from './components/ProjectPageComponent/ProjectPageComponent'
import ContactPageComponent from './components/contactPageComponent/contactPageComponent'

const App = () => {
  return (

  <BrowserRouter>
    <div className="main-page">
      <Routes>
        <Route exact path ='/' element={<HomePageComponent/>}></Route>
        <Route path = '/aboutme' element={<AboutPageComponent/>}></Route>
        <Route path = '/projects' element={<ProjectPageComponent/>}></Route>
        <Route path = '/contact' element={<ContactPageComponent/>}></Route>
      </Routes>

    </div>
  </BrowserRouter>
  )
}

export default App