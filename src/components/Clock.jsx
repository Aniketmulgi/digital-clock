import React, { useEffect, useState } from 'react'
import Digits from './Digits'

const Clock = () => {
    const [time, setTime] = useState(new Date())
    useEffect(() => {
      const id=setInterval(() => {
        setTime(new Date())
      }, 1000);
      return () => {
        clearInterval(id)
      }
    }, [])
    
  return (
    <div className='display'>
        <Digits time={time.getHours()}/>
        <Separator/>
        <Digits time={time.getMinutes()}/>
        <Separator/>
        <Digits time={time.getSeconds()}/>
    </div>
  )
}

export default Clock


const Separator = () => {
  return (
      <div>
            <div className='separator'>
            <span className="dot"></span>
            <span className="dot"></span>
            </div>
        </div>
  )
}
