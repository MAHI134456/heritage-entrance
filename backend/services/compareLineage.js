function compareLineages(lineageA, lineageB, maxGeneration = 7) {
  // lineageA: from DB
  // lineageB: from request body (already hashed)

  const mapA = new Map();

  // Build lookup for lineage A
  lineageA.forEach((item) => {
    mapA.set(item.name_hash, item.generation);
  });

  let closestMatch = null;

  lineageB.forEach((itemB) => {
    if (mapA.has(itemB.name_hash)) {
      const genA = mapA.get(itemB.name_hash);
      const genB = itemB.generation;

      const distance = Math.min(genA, genB);

      if (
        !closestMatch ||
        distance < Math.min(closestMatch.genA, closestMatch.genB)
      ) {
        closestMatch = {
          name_hash: itemB.name_hash,
          genA,
          genB,
        };
      }
    }
  });

  if (!closestMatch) {
    return { status: "SAFE" };
  }

  if (Math.min(closestMatch.genA, closestMatch.genB) < maxGeneration) {
    return {
      status: "RESTRICTED",
      generationA: closestMatch.genA,
      generationB: closestMatch.genB,
    };
  }

  return { status: "SAFE" };
}

module.exports = compareLineages;
