from typing import List


class Solution:
    def minZeroArray(self, nums: List[int], queries: List[List[int]]) -> int:
        answer = 0
        for i, target in enumerate(nums):
            if target == 0:
                continue
            # reach is a bitset: bit s is set when sum s can be removed from nums[i]
            reach = 1
            mask = (1 << (target + 1)) - 1
            earliest = -1
            for k, (l, r, val) in enumerate(queries):
                if l <= i <= r:
                    reach = (reach | (reach << val)) & mask
                    if reach >> target & 1:
                        earliest = k + 1
                        break
            if earliest == -1:
                return -1
            answer = max(answer, earliest)
        return answer
