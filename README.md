## A* Path Finding Algorithm!

- A* = Informed Exploration 
- It explores forward
- It remembers where it came from
- It prefers paths that feel closer to the goal
- It never panics or loops

# Core Idea 
- Every Cell Gets 3 Numbers

### G (cost so far)
- cost so far
- how far am i from the start if i come this way

### H (heuristic)
- how far do i estimate I still am from the goal/target
- Use Manhattan Distance => |x1 - x2| + |y1 - y2|

### F (total score)
- f = g + h 
- lower f = much better!
- A* always chooses the cell with lowest f next!

### The Struct -- CELL 
- has x , y , isWall , f , g , h & parent 
- parent => to walk backwards and reconstruct the path 

### Important Sets 
- OpenSet = Not Explored
- ClosedSet = Already Explored
- Path -= Final Solution!

#### The Grid
- grid is the world --- 2d array grid[x][y] cols/rows

