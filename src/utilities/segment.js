const Digit_Map = {
    0: [true, true, true, true, true, true, false],
    1: [false, true, true, false, false, false, false],
    2: [true, true, false, true, true, false, true],
    3: [true, true, true, true, false, false, true],
    4: [false, true, true, false, false, true, true],
    5: [true, false, true, true, false, true, true],
    6: [true, false, true, true, true, true, true],
    7: [true, true, true, false, false, false, false],
    8: [true, true, true, true, true, true, true],
    9: [true, true, true, true, false, true, true],
};

// constants/segmentPaths.js
const SEGMENT_PATHS = [
  "m 70,0 8,8 -8,8 H 18 L 10,8 18,0 Z",
  "m 72,18 8,-8 8,8 v 52 l -8,8 -8,-8 z",
  "m 72,90 8,-8 8,8 v 52 l -8,8 -8,-8 z",
  "m 70,144 8,8 -8,8 H 18 L 10,152 18,144 Z",
  "m 0,90 8,-8 8,8 v 52 l -8,8 -8,-8 z",
  "m 0,18 8,-8 8,8 V 70 L 8,78 0,70 Z",
  "m 70,72 8,8 -8,8 H 18 L 10,80 18,72 Z"
];

export {SEGMENT_PATHS,Digit_Map}