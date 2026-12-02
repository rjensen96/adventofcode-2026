/**
 * Maybe there's a faster way to find what they're looking for: identify the three most common IDs in the list. For example:
  57
  57
  55
  57
  76
  78
  57
  45
  43
  78
  43
  76
  43
  78
  57
  45
  57
  76
  43
  43
  76
In this list, the three most common IDs are 76, 57, and 43. Surely, these are the IDs for the gizmos, contraptions, and apparatuses! (Multiplying these IDs together gives 186276.)

Analyze your list of IDs. What do you get if you multiply together the three IDs which appear most often?
 */

const input = [
  57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
  43, 76,
];

import fs from "fs";

function getInput(simple = false) {
  if (simple) {
    return [
      57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76,
      43, 43, 76,
    ];
  }

  const rawText = fs.readFileSync(
    "/Users/ryanjensen/Documents/GitHub/adventofcode-2026/input.txt",
    "utf-8",
  );

  return rawText.split("\n");
}

function getIdMap(idList) {
  const idMap = {}; // id : count
  idList.forEach((id) => {
    if (idMap[id] !== undefined) {
      idMap[id] += 1;
    } else {
      idMap[id] = 1;
    }
  });
  return idMap;
}

const product = (stringNumberList) =>
  stringNumberList.map(Number).reduce((a, b) => a * b);

function leastCommonIds() {
  const input = getInput();
  const idMap = getIdMap(input);
  const allIds = Object.keys(idMap);

  allIds.sort((ida, idb) => idMap[ida] - idMap[idb]);
  const leastCommon = allIds.slice(0, 3);
  console.log("leastCommon", leastCommon);
  return product(leastCommon);
}

function mostCommonIds() {
  const input = getInput();
  const idMap = getIdMap(input);
  const allIds = Object.keys(idMap);

  allIds.sort((ida, idb) => idMap[idb] - idMap[ida]);
  const mostCommon = allIds.slice(0, 3);
  console.log("mostCommon", mostCommon);
  return product(mostCommon);
}

// first attempt and a terrible one.
// tried to optimize, minimize loops and stuff
// but ultimately ended up with a ton of loops, especially for the least common
function badSolution(idList) {
  const idMap = getIdMap(idList);

  const allIds = Object.keys(idMap);

  const bottomThreeIds = allIds
    .slice(0, 3)
    .sort((idA, idB) => idMap[idA] > idMap[idB]);

  console.log(
    "bottomThreeIds",
    bottomThreeIds,
    bottomThreeIds.map((id) => idMap[id]),
  );

  // top three
  allIds.forEach((candidateId) => {
    const rankings = [0, 1, 2];
    let swapped = false;

    rankings.forEach((ranking) => {
      const incumbentId = topThreeIds[ranking];
      if (idMap[candidateId] > idMap[incumbentId] && !swapped) {
        topThreeIds[ranking] = candidateId;
        swapped = true;
      }
    });
  });

  // bottom three
  allIds.forEach((candidateId, idx) => {
    if (idx < 3) {
      return; // hacky as crap
    }
    const rankings = [0, 1, 2];
    let swapped = false;

    rankings.forEach((ranking) => {
      const incumbentId = bottomThreeIds[ranking];
      if (idMap[candidateId] < idMap[incumbentId] && !swapped) {
        bottomThreeIds[ranking] = candidateId;
        swapped = true;
        bottomThreeIds.sort((idA, idB) => idMap[idA] > idMap[idB]);
      }
    });
  });

  console.log("top three", topThreeIds);
  console.log("bottom three", bottomThreeIds);

  const topThreeProduct = topThreeIds.map(Number).reduce((a, b) => a * b);
  const bottomThreeProduct = bottomThreeIds.map(Number).reduce((a, b) => a * b);

  console.log("topThreeProduct", topThreeProduct);
  console.log("bottomThreeProduct", bottomThreeProduct);
}

console.log("most common ids result", mostCommonIds());
console.log("least common ids result: ", leastCommonIds());
