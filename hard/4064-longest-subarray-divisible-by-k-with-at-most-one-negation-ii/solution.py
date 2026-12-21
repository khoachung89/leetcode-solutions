from typing import List


class Solution:
    def longestSubarray(self, nums: List[int], k: int) -> int:
        n = len(nums)
        first = [-1] * k
        last = [-1] * k
        p = 0
        first[0] = last[0] = 0
        for i, x in enumerate(nums):
            p = (p + x) % k
            if first[p] < 0:
                first[p] = i + 1
            last[p] = i + 1

        # No negation: two equal prefix residues.
        best = max(last[v] - first[v] for v in range(k) if first[v] >= 0)

        # Group element positions by the residue c = 2 * x mod k that negating them removes.
        groups = {}
        for i, x in enumerate(nums):
            groups.setdefault(2 * x % k, []).append(i)

        order = sorted((v for v in range(k) if first[v] >= 0), key=lambda v: first[v])
        for c, pos in groups.items():
            j = 0
            m = len(pos)
            for v in order:
                f = first[v]
                if n - f <= best:
                    break  # no longer window can start here or later
                while j < m and pos[j] < f:
                    j += 1
                if j == m:
                    break
                e = last[(v + c) % k]
                # The element to negate, pos[j], must lie inside: f <= pos[j] < e.
                if e > pos[j] and e - f > best:
                    best = e - f
        return best
