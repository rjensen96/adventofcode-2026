import fs from "fs";
import assert from "assert";

const waypointTemplate = "roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv";

function getInput() {
  return fs.readFileSync(
    "/Users/ryan/Documents/adventofcode-2026/day2/input.txt",
    "utf-8",
  );
}

function getDistance(program) {
  const programInstructions = [...program];

  const traversedPoints = [];
  const waypoints = [...waypointTemplate];

  // start at red
  while (waypoints[0] !== "r") {
    waypoints.shift();
  }

  programInstructions.forEach((instruction) => {
    traversedPoints.push(waypoints.shift());
    while (waypoints[0] !== instruction) {
      traversedPoints.push(waypoints.shift());
      if (waypoints.length < 5) {
        waypoints.push(...waypointTemplate);
      }
    }
  });

  return traversedPoints.length;
}

assert(getDistance("obbvb") === 16);
assert(getDistance("roygbv") === 11);
assert(getDistance("vbgyor") === 30);
assert(getDistance("vvvvvv") === 35);

const fullInput = getInput();
console.log("full distance", getDistance(fullInput));

function rearrange2(program) {
  const programInstructions = [...program];
  const updatedProgram = [];
  const orderedColors = [..."roygbv"];
  const options = new Set(programInstructions);

  const filterToColor = (color) => {
    return programInstructions.filter((instruction) => instruction === color);
  };

  // start with reds
  updatedProgram.push(...filterToColor("r"));
  options.delete("r");

  for (let i = orderedColors.length - 1; i >= 0; i--) {
    if (options.has(orderedColors[i])) {
      updatedProgram.push(...filterToColor(orderedColors[i]));
      options.delete(orderedColors[i]);
    }
  }

  return updatedProgram.join("");
}

let result = rearrange2("rybryb");
console.log(`rybryb becomes ${result}`);
assert(result === "rrbbyy");

result = rearrange2("vrvbvg");
console.log(`vrvbvg becomes ${result}`);
assert(result === "rvvvbg");

const updatedProgram = rearrange2(fullInput);
const distanceOfUpdated = getDistance(updatedProgram);

console.log(`distance of updated program: ${distanceOfUpdated}`);
