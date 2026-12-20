from typing import List


class Solution:
    def largestTimeFromDigits(self, arr: List[int]) -> str:
        best = -1  # best time found, in minutes since 00:00
        # Try every ordering of the four positions (4! = 24 of them).
        for i in range(4):
            for j in range(4):
                for k in range(4):
                    if len({i, j, k}) < 3:
                        continue
                    m = 6 - i - j - k  # the remaining index
                    hours = arr[i] * 10 + arr[j]
                    minutes = arr[k] * 10 + arr[m]
                    if hours < 24 and minutes < 60:
                        best = max(best, hours * 60 + minutes)
        if best < 0:
            return ""
        return f"{best // 60:02d}:{best % 60:02d}"
