import fs from "fs";
import assert from "assert";

function getInput() {
  //   return fs.readFileSync(
  //     "/Users/ryan/Documents/adventofcode-2026/day3/input-simple.txt",
  //     "utf-8",
  //   );

  return fs.readFileSync(
    "/Users/ryan/Documents/adventofcode-2026/day3/input.txt",
    "utf-8",
  );
}

function inputToGrid(input) {
  return input.split("\n").map((line) => [...line]);
}

function locationIsTree(grid, pair) {
  return grid[pair.y][pair.x] === "#";
}

function getInitialCoords(size) {
  return [
    { x: 0, y: 0 },
    { x: size, y: 0 },
    { x: 0, y: size },
    { x: size, y: size },
  ];
}

function bumpCoords(coords, xBump, yBump) {
  for (const pair of coords) {
    pair.x += xBump;
    pair.y += yBump;
  }
}

function resetX(coords, size) {
  coords[0].x = 0;
  coords[1].x = size;
  coords[2].x = 0;
  coords[3].x = size;
}

function countSquares() {
  const input = getInput();
  const grid = inputToGrid(input);
  const gridSize = grid.length; // real input is a true square 141 x 141

  let squareSize = 1;
  let numberOfSquares = 0;

  const maxIndex = gridSize - 1;

  while (squareSize <= maxIndex) {
    const coords = getInitialCoords(squareSize);
    while (coords[2].y <= maxIndex) {
      while (coords[1].x <= maxIndex) {
        if (coords.every((pair) => locationIsTree(grid, pair))) {
          numberOfSquares++;
        }
        bumpCoords(coords, 1, 0);
      }
      resetX(coords, squareSize);
      bumpCoords(coords, 0, 1);
    }
    squareSize++;
  }

  console.log("number of squares:", numberOfSquares);
}

countSquares();
