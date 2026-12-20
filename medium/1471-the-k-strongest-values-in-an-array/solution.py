from typing import List


class Solution:
    def getStrongest(self, arr: List[int], k: int) -> List[int]:
        arr = sorted(arr)
        m = arr[(len(arr) - 1) // 2]
        # The strongest values sit at the two ends of the sorted array.
        i, j = 0, len(arr) - 1
        result = []
        while len(result) < k:
            # On a tie in distance, the larger value (right end) wins.
            if m - arr[i] > arr[j] - m:
                result.append(arr[i])
                i += 1
            else:
                result.append(arr[j])
                j -= 1
        return result
