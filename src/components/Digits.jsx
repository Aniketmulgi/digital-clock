import React from 'react'
import './global.css'
import Segment from './Segment'

const Digits = ({ time }) => {
  return (
    <div className="segment">
      <Segment value={Math.floor(time / 10)} />
      <Segment value={time % 10} />
    </div>
  );
};

export default Digits

