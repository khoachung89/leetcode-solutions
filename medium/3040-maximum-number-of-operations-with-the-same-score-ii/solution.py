from typing import List


class Solution:
    def maxOperations(self, nums: List[int]) -> int:
        n = len(nums)

        def best(score: int) -> int:
            # prev[l] = most operations on the block of length L - 2 starting at l
            # (only lengths with n's parity are ever reached)
            prev = [0] * (n + 1)
            for length in range(n % 2 + 2, n + 1, 2):
                cur = [0] * (n - length + 1)
                for l in range(n - length + 1):
                    r = l + length - 1
                    v = 0
                    if nums[l] + nums[l + 1] == score:
                        v = 1 + prev[l + 2]
                    if nums[r - 1] + nums[r] == score:
                        v = max(v, 1 + prev[l])
                    if nums[l] + nums[r] == score:
                        v = max(v, 1 + prev[l + 1])
                    cur[l] = v
                prev = cur
            return prev[0]

        return max(best(nums[0] + nums[1]), best(nums[-2] + nums[-1]), best(nums[0] + nums[-1]))
