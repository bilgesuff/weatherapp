import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/header'
import SearchButton from './components/searchbutton';
import SubHeader from './components/subheader';

function App() {
  const [count, setCount] = useState(0)
  const[weather,setWeather] = useState(null);

  return (
    <>
      <Header />
      <SearchButton setWeather={setWeather} />
      <SubHeader weather = {weather}/>
    </>
  )
}

export default App
