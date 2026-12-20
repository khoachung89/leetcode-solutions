from typing import List


class Solution:
    def substringXorQueries(self, s: str, queries: List[List[int]]) -> List[List[int]]:
        # best[value] = [left, right] of the shortest (then leftmost) substring with that value.
        best = {}
        n = len(s)
        for i in range(n):
            if s[i] == "0":
                best.setdefault(0, [i, i])  # longer substrings starting with 0 are never shortest
                continue
            val = 0
            for j in range(i, min(n, i + 30)):  # values stay below 2^30
                val = (val << 1) | (ord(s[j]) - 48)
                cur = best.get(val)
                if cur is None or cur[1] - cur[0] > j - i:
                    best[val] = [i, j]
        return [list(best.get(a ^ b, [-1, -1])) for a, b in queries]
