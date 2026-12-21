from typing import List


class Solution:
    def countStaircase(self, nums: List[int]) -> int:
        n = len(nums)
        # Occurrence lists: pos[v] holds the indexes of v, idx[i] is i's place in its list.
        pos = {}
        idx = [0] * n
        for i, v in enumerate(nums):
            lst = pos.setdefault(v, [])
            idx[i] = len(lst)
            lst.append(i)
        nxt = [-1] * n  # next index holding the same value
        for i, v in enumerate(nums):
            lst = pos[v]
            if idx[i] + 1 < len(lst):
                nxt[i] = lst[idx[i] + 1]

        # A staircase with k distinct values has length k(k+1)/2, so k <= big_k.
        big_k = 1
        while (big_k + 1) * (big_k + 2) // 2 <= n:
            big_k += 1

        INF = n + 1
        firsts = []  # first occurrences of the distinct values at or after left, ascending
        ans = 0
        for left in range(n - 1, -1, -1):
            if nxt[left] != -1:
                try:
                    firsts.remove(nxt[left])
                except ValueError:
                    pass
            firsts.insert(0, left)
            if len(firsts) > big_k + 1:
                firsts.pop()

            max_lo = -1  # every rank-j value needs its j-th occurrence (from its first) by r
            min_hi = INF  # ... and its (j+1)-th occurrence after r
            for k in range(1, len(firsts) + 1):
                right = left + k * (k + 1) // 2 - 1
                if right >= n:
                    break
                p = firsts[k - 1]
                occ = pos[nums[p]]
                t = idx[p] + k - 1
                if t >= len(occ):
                    break  # the rank-k value can never reach k copies
                max_lo = max(max_lo, occ[t])
                if t + 1 < len(occ):
                    min_hi = min(min_hi, occ[t + 1])
                if min_hi <= right:
                    break  # some value already has too many copies; longer windows only add more
                if max_lo <= right and (k == len(firsts) or firsts[k] > right):
                    ans += 1
        return ans
