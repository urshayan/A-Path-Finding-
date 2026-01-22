
const canvas = document.getElementById("canvas");

const ctx = canvas.getContext("2d");


const cols = 30;
const rows = 30;
const size = canvas.width / cols;

let grid = [];
let start = null;
let end = null;
let openSet = [];
let closedSet = [];
let path = [];
let running = false;

// Node --- each cell is a node 

class Cell{
    constructor(x,y){
    this.x = x;
    this.y = y;
    this.wall = false;
    this.f = 0;
    this.g = 0;
    this.h = 0;
    this.parent = null;
 }
    // funtioooon
    neighbours(){
      const n = [];

      if (this.x > 0)       n.push(grid[this.x -1][this.y]);
      if (this.x < cols -1) n.push(grid[this.x + 1][this.y]);
      if (this.y > 0)       n.push(grid[this.x][this.y -1]);
      if (this.y < rows -1) n.push(grid[this.x][this.y + 1]);
     
      return n;

    }

  }





// initalizx  the grid!
  for (let x = 0; x < cols; x++){
    grid[x] = [];
    for (let y = 0; y < rows; y++){
    grid[x][y] = new Cell(x,y);
  }
}


///////// heuristic
function heuristic(a,b){
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

// Draw ---- the booring part 

function draw(){

  ctx.clearRect(0,0,canvas.width,canvas.height)

  for (let x = 0; x < cols; x++){
    for (let y = 0; y < rows; y++){
      const c = grid[x][y];
      ctx.strokeStyle = "#222";
      ctx.strokeRect(x * size, y * size, size,size);

      if (c.wall){
        ctx.fillStyle = "#333";
        ctx.fillRect(x * size, y * size, size, size);
      }
    }
  }

  for (const c of closedSet){
    ctx.fillStyle = "#552222";
    ctx.fillRect(c.x * size , c.y * size , size, size);
  }
  
  for (const c of openSet){
    ctx.fillStyle = "#224455";
    ctx.fillRect(c.x * size, c.y * size, size , size);
  }
  
  for (const c of path){
    ctx.fillStyle = "#f5d742";
    ctx.fillRect(c.x * size, c.y * size, size , size);
  }

  if (start) {
    ctx.fillStyle = "#00ff88";
    ctx.fillRect(start.x * size, start.y * size, size, size);
  }

  if (end) {
    ctx.fillStyle = "#ff4444";
    ctx.fillRect(end.x * size, end.y * size, size, size);
  }

}


//// A* Steppp 
//

function step(){

    if(openSet.length === 0){
    running = false;
    return;
  }

  let current = openSet.reduce((a,b) => a.f < b.f ? a : b);

  if (current === end){
    path = [];
    let temp = current;
    while (temp){
      path.push(temp);
      temp = temp.parent;
    }
    running = false;
    return;
  }

  openSet = openSet.filter(c => c !== current);
  closedSet.push(current);

   for (const neighbour of current.neighbours()){
    
    if (neighbour.wall || closedSet.includes(neighbour)) continue;
    
    const tempG = current.g + 1;

    if (!openSet.includes(neighbour)){
      openSet.push(neighbour);
    }else if (tempG >= neighbour.g){
      continue;
    }

    neighbour.g = tempG;
    neighbour.h = heuristic(neighbour,end);
    neighbour.f = neighbour.g + neighbour.h;
    neighbour.parent = current;

  }

}

// Animation loooopie

function animate(){
  if (running) step();
  draw();
  requestAnimationFrame(animate);
}

animate();

/// mousie and keyboard inputs

canvas.addEventListener("click", e => {
      if (running) return;  // no clicks when running
      
const rect = canvas.getBoundingClientRect();
const x = Math.floor((e.clientX - rect.left)/ size);
const y = Math.floor((e.clientY - rect.top) / size);
  
  const cell = grid[x][y];

  if (!start) start = cell;
  else if (!end && cell !== start ) end = cell;
  else if (cell !== start && cell !== end) cell.wall = !cell.wall;
});

document.addEventListener("keydown", e => {

    if (e.code === "Space" && start && end && !running){
      openSet = [start];
    closedSet = [];
    path = [];
    running = true;
  }
});



