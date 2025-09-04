import NavBar from './components/NavBar';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import News from './components/News';
import { useState } from 'react';

function App() {

  const[categories,setCategories]=useState('general');

  return (
    <div >
      <NavBar setCategories={setCategories}></NavBar>
      <News categories={categories}></News>
    </div>
  );
}

export default App;

