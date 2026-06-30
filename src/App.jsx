import React, { useState } from 'react'
import Clock from './components/Clock'
import { MdOutlineWbSunny } from "react-icons/md";
import { FiMoon } from "react-icons/fi";

const App = () => {
  const [theme, setTheme] = useState("dark")

  const themetoggle=()=>{
    setTheme(theme==="dark"? "light" : "dark")
    document.documentElement.dataset.theme=theme
  }
  return (
    <div>
      <div className="toggle" onClick={themetoggle}>
        {theme==="light" ? <FiMoon className='icons'/> : <MdOutlineWbSunny className='icons'/>}
      </div>
      <div className='clock'>
      <Clock/>
      </div>
    </div>
  )
}

export default App