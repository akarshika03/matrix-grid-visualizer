
import React, { useState } from "react";
import "./App.css";

const ROWS = 10;
const COLS = 10;
const initialGrid = () =>
  Array.from({ length: ROWS }, () => Array(COLS).fill(0));


function App() {
 const [grid, setGrid] = useState(initialGrid());



  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);

  const handleCellClick = (r, c) => {
    // if start not chosen
    if (!start) {
      setStart([r, c]);
      return;
    }
   


    // if end not chosen
    if (!end && !(start[0] === r && start[1] === c)) {
      setEnd([r, c]);
      return;
    }
    

    // otherwise toggle wall
    const newGrid = grid.map((row) => [...row]);
    newGrid[r][c] = newGrid[r][c] === 0 ? 1 : 0;
    setGrid(newGrid);
  };

   const resetGrid = () => {
  setGrid(initialGrid());
  setStart(null);
  setEnd(null);
};
 const findPath = () => {
  if (!start || !end) return;

  const directions = [
    [0,1],[1,0],[0,-1],[-1,0] // right, down, left, up
  ];

  const queue = [[...start]];
  const visited = new Set();
  visited.add(start.toString());

  const parent = {};

  while (queue.length) {
    const [r,c] = queue.shift();

    if (r === end[0] && c === end[1]) break;

    for (let [dr,dc] of directions) {
      const nr = r + dr, nc = c + dc;

      if (
        nr>=0 && nr<ROWS && nc>=0 && nc<COLS && 
        grid[nr][nc] !== 1 && 
        !visited.has([nr,nc].toString())
      ) {
        visited.add([nr,nc].toString());
        parent[[nr,nc]] = [r,c];
        queue.push([nr,nc]);
      }
    }
  }

  let pathCell = end;
  const newGrid = grid.map(row => [...row]);

  while (pathCell && parent[pathCell]) {
  const [r, c] = pathCell;

  // don't overwrite the end cell color
  if (!(r === end[0] && c === end[1])) {
    newGrid[r][c] = 2;
  }

  pathCell = parent[pathCell];
}


  setGrid(newGrid);
};

  return (
    <div className="app">
      <h1>Matrix Grid Visualizer</h1>
     <div className="legend">
  <span className="legend-box start"></span>
  <span className="legend-box end"></span>
  <span className="legend-box wall"></span>
  <span className="legend-box path"></span>
</div>

 <button onClick={findPath} className="btn">Find Shortest Path</button>
  <button onClick={resetGrid} className="btn btn-reset">Reset</button>

      <div className="grid">
        {grid.map((row, r) =>
          row.map((_, c) => {
            const isStart = start && start[0] === r && start[1] === c;
            const isEnd = end && end[0] === r && end[1] === c;


            return (
              <div
                key={`${r}-${c}`}
                className={`cell 
                ${isStart ? "start" : ""} 
                ${isEnd ? "end" : ""} 
                ${grid[r][c] === 1 ? "wall" : ""} 
                ${grid[r][c] === 2 ? "path" : ""}`}
                onClick={() => handleCellClick(r, c)}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
export default App;
