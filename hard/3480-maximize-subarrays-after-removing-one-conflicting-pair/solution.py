from typing import List


class Solution:
    def maxSubarrays(self, n: int, conflictingPairs: List[List[int]]) -> int:
        by_right = [[] for _ in range(n + 1)]
        for idx, (a, b) in enumerate(conflictingPairs):
            if a > b:
                a, b = b, a
            by_right[b].append((a, idx))
        gain = [0] * len(conflictingPairs)
        top1, top1_idx, top2 = 0, -1, 0  # two largest left ends among pairs with b <= r
        base = 0
        for r in range(1, n + 1):
            for a, idx in by_right[r]:
                if a > top1:
                    top2 = top1
                    top1, top1_idx = a, idx
                elif a > top2:
                    top2 = a
            base += r - top1  # valid starts are top1 + 1 .. r
            if top1_idx >= 0:
                gain[top1_idx] += top1 - top2  # extra starts if that pair is removed
        return base + max(gain)
