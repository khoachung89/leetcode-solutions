from collections import deque
from typing import List


class Solution:
    def findAllRecipes(self, recipes: List[str], ingredients: List[List[str]],
                       supplies: List[str]) -> List[str]:
        # edge ingredient -> recipe; a recipe is ready when all its ingredients are
        need = {}
        users = {}
        for r, ings in zip(recipes, ingredients):
            need[r] = len(ings)
            for ing in ings:
                users.setdefault(ing, []).append(r)
        # Kahn's algorithm, starting from what we already have
        queue = deque(supplies)
        made = []
        while queue:
            item = queue.popleft()
            for r in users.get(item, []):
                need[r] -= 1
                if need[r] == 0:
                    made.append(r)
                    queue.append(r)
        return made
