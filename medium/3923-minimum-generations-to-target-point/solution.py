from typing import List


class Solution:
    def minGenerations(self, points: List[List[int]], target: List[int]) -> int:
        have = {tuple(p) for p in points}
        goal = tuple(target)
        k = 0
        while goal not in have:
            pts = list(have)
            fresh = set()
            for i in range(len(pts)):
                a = pts[i]
                for j in range(i + 1, len(pts)):
                    b = pts[j]
                    c = ((a[0] + b[0]) // 2, (a[1] + b[1]) // 2, (a[2] + b[2]) // 2)
                    if c not in have:
                        fresh.add(c)
            if not fresh:
                return -1
            have |= fresh
            k += 1
        return k
