function findAllRecipes(recipes, ingredients, supplies) {
  // edge ingredient -> recipe; a recipe is ready when all its ingredients are
  const need = new Map();
  const users = new Map();
  recipes.forEach((r, i) => {
    need.set(r, ingredients[i].length);
    for (const ing of ingredients[i]) {
      if (!users.has(ing)) users.set(ing, []);
      users.get(ing).push(r);
    }
  });
  // Kahn's algorithm, starting from what we already have
  const queue = [...supplies];
  const made = [];
  for (let head = 0; head < queue.length; head++) {
    for (const r of users.get(queue[head]) || []) {
      need.set(r, need.get(r) - 1);
      if (need.get(r) === 0) {
        made.push(r);
        queue.push(r);
      }
    }
  }
  return made;
}

module.exports = { findAllRecipes };
