import './App.css'
import React from 'react'
import Header from "./components/Header";
import {Outlet } from "react-router-dom";
import Footer from './components/Footer';
import { Provider } from 'react-redux';
import AppStore from "./utilis/AppStore"

const App = () => {
  return (
    <div>
      <Provider store={AppStore}> 
      <Header/>
      <Outlet/>
      <Footer/>
      </Provider>
    </div>
  )
}

export default App



