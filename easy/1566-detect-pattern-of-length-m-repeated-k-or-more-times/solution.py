from typing import List


class Solution:
    def containsPattern(self, arr: List[int], m: int, k: int) -> bool:
        need = m * (k - 1)  # matches arr[i] == arr[i + m] needed in a row
        run = 0
        for i in range(len(arr) - m):
            if arr[i] == arr[i + m]:
                run += 1
                if run >= need:
                    return True
            else:
                run = 0
        return False
