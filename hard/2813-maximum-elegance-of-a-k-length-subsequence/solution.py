from typing import List


class Solution:
    def findMaximumElegance(self, items: List[List[int]], k: int) -> int:
        items = sorted(items, key=lambda it: -it[0])
        seen = set()
        spare = []  # profits of chosen items whose category was already covered; smallest on top
        total = 0
        for profit, cat in items[:k]:
            total += profit
            if cat in seen:
                spare.append(profit)
            else:
                seen.add(cat)
        best = total + len(seen) ** 2
        for profit, cat in items[k:]:
            if not spare:
                break  # every chosen item is the only one of its category
            if cat in seen:
                continue  # a new item of a known category cannot raise the distinct count
            # Swap the cheapest duplicate for this new category.
            total += profit - spare.pop()
            seen.add(cat)
            best = max(best, total + len(seen) ** 2)
        return best
