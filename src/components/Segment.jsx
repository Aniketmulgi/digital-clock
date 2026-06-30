import { Digit_Map, SEGMENT_PATHS } from '../utilities/segment';
import React from 'react';

export default function Segment({ value }) {
  return (
    <div>
      <svg
        width="88"
        height="160"
        viewBox="0 0 88 160"
        className="digit"
      >
        {SEGMENT_PATHS.map((d, index) => (
          <path
            key={index}
            d={d}
            className={Digit_Map[value][index] ? 'segment-on' : 'segment-off'}
          />
        ))}
      </svg>
    </div>
  );
}