import React from 'react'
import Home from '../pages/Home'
import About from '../pages/About'
import Student from '../pages/Student'
import Contact from '../pages/Contact'
import { Route, Routes } from 'react-router-dom'
import Login from '../pages/Login'
import MainLayout from '../layout/MainLayout'

const AppRoutes = () => {
  return (
    <>
    
<Routes>
   <Route element={<MainLayout/>}>
     <Route path="/"  element={<Home/>}/>
     <Route path="/about"  element={<About/>}/>
     <Route path="/student"  element={<Student/>}/>
   <Route path="/contact"  element={<Contact/>}/>

   </Route>
   
   <Route path="/login"  element={<Login/>}/>
    
</Routes>
    
    
    </>
  )
}

export default AppRoutes