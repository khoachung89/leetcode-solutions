from typing import List


class Solution:
    def maxLength(self, arr: List[str]) -> int:
        # keep only words without repeated letters, each as a 26-bit mask
        masks = []
        for word in arr:
            mask = 0
            for ch in word:
                bit = 1 << (ord(ch) - 97)
                if mask & bit:
                    mask = -1
                    break
                mask |= bit
            if mask != -1:
                masks.append(mask)

        best = 0

        def dfs(i: int, used: int) -> None:
            nonlocal best
            best = max(best, bin(used).count("1"))
            for k in range(i, len(masks)):
                if used & masks[k] == 0:
                    dfs(k + 1, used | masks[k])

        dfs(0, 0)
        return best
