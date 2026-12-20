from typing import List


class Solution:
    def maxSumTwoNoOverlap(self, nums: List[int], firstLen: int, secondLen: int) -> int:
        prefix = [0]
        for x in nums:
            prefix.append(prefix[-1] + x)

        def best(left: int, right: int) -> int:
            # Best total with a window of size `left` placed before a window of size `right`.
            result = 0
            best_left = 0  # best left-window sum ending at or before the current split
            for end in range(left + right, len(nums) + 1):
                split = end - right
                best_left = max(best_left, prefix[split] - prefix[split - left])
                result = max(result, best_left + prefix[end] - prefix[split])
            return result

        return max(best(firstLen, secondLen), best(secondLen, firstLen))
