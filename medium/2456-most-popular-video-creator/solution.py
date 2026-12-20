from typing import List


class Solution:
    def mostPopularCreator(self, creators: List[str], ids: List[str], views: List[int]) -> List[List[str]]:
        total = {}  # creator -> sum of views
        best = {}   # creator -> (views, id) of the top video
        for c, i, v in zip(creators, ids, views):
            total[c] = total.get(c, 0) + v
            cur = best.get(c)
            if cur is None or v > cur[0] or (v == cur[0] and i < cur[1]):
                best[c] = (v, i)
        top = max(total.values())
        return [[c, best[c][1]] for c, s in total.items() if s == top]
