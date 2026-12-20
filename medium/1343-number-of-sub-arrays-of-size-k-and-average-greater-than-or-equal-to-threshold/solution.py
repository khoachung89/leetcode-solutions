from typing import List


class Solution:
    def numOfSubarrays(self, arr: List[int], k: int, threshold: int) -> int:
        target = k * threshold  # average >= threshold  <=>  sum >= k * threshold
        window = sum(arr[:k])
        count = 1 if window >= target else 0
        for i in range(k, len(arr)):
            window += arr[i] - arr[i - k]  # slide: add the new item, drop the oldest
            if window >= target:
                count += 1
        return count
