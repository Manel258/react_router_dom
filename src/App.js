import React from 'react'
import Home from './components/Home'
import Data, { DataLoader } from './components/Data'
import Contact from './components/Contact'
import { createBrowserRouter, createRoutesFromElements, Link, Outlet, Route, Router, RouterProvider } from 'react-router-dom'
const App = () => {
  const root = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<Root/>}>
        <Route index element={<Home/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/data' element={<Data/>} loader={DataLoader}/>
      </Route>
    )
  )
  return (
    <div className='App'>
      <RouterProvider router={root}/>
    </div>
  )
}

export default App
export const Root = () => {
  return <>
  <div>
    <Link to='/'>Home</Link>
    <Link to='/contact'>Contact</Link>
    <Link to='/data'>Data</Link>
  </div>
  <div>
    <Outlet></Outlet>
  </div>
  </>
  
}
