
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Navuser from './component/Navuser';
import Listuser from './component/Listuser';
import Home from './component/Home';
import Profile from './component/Profile';
import { useState } from 'react';
import Privet from './component/Privet';

function App() {
  const [lol,setlol]=useState(false)
  return (
    <div className="App">
      <Navuser lol={lol} setlol={setlol}/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/User' element={<Privet lol={lol}><Listuser/></Privet>}/>
        <Route path='/Profile/:id' element={<Privet lol={lol}><Profile/></Privet>}/>
      </Routes>
      
    </div>
  );
}

export default App;
