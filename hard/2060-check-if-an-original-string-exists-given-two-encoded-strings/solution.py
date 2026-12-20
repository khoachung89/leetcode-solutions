from functools import lru_cache


class Solution:
    def possiblyEquals(self, s1: str, s2: str) -> bool:
        n1, n2 = len(s1), len(s2)

        def numbers(s: str, i: int):
            # every (value, next index) a run of digits starting at i can stand for
            value = 0
            j = i
            while j < len(s) and s[j].isdigit():
                value = value * 10 + int(s[j])
                j += 1
                yield value, j

        @lru_cache(maxsize=None)
        def dfs(i: int, j: int, diff: int) -> bool:
            # diff = characters produced by s1[:i] minus characters produced by s2[:j]
            if i == n1 and j == n2:
                return diff == 0
            if i < n1 and s1[i].isdigit():
                return any(dfs(ni, j, diff + v) for v, ni in numbers(s1, i))
            if j < n2 and s2[j].isdigit():
                return any(dfs(i, nj, diff - v) for v, nj in numbers(s2, j))
            if diff > 0:  # s1 is ahead with wildcards: s2's letter fills one
                return j < n2 and dfs(i, j + 1, diff - 1)
            if diff < 0:  # s2 is ahead with wildcards: s1's letter fills one
                return i < n1 and dfs(i + 1, j, diff + 1)
            return i < n1 and j < n2 and s1[i] == s2[j] and dfs(i + 1, j + 1, 0)

        return dfs(0, 0, 0)
