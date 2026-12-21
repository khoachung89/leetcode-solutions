from typing import List


class Solution:
    def minMaxSubarraySum(self, nums: List[int], k: int) -> int:
        n = len(nums)

        def pairs(a: int, b: int) -> int:
            # Count (x, y) with 0 <= x < a, 0 <= y < b and x + y <= k - 1:
            # left extension x, right extension y, subarray length x + y + 1 <= k.
            K = k - 1
            xmax = min(a - 1, K)
            if xmax < 0:
                return 0
            res, start = 0, 0
            full = min(xmax, K - b + 1)  # for x <= full every y in [0, b) fits
            if full >= 0:
                res = (full + 1) * b
                start = full + 1
            if start <= xmax:  # here y ranges over [0, K - x]
                cnt = xmax - start + 1
                res += ((K - start + 1) + (K - xmax + 1)) * cnt // 2
            return res

        def contribution(better) -> int:
            # better(p, q): p beats q as the chosen extreme; ties go to the left element.
            left = [0] * n   # how far each element extends to the left (count of starts)
            right = [0] * n  # how far it extends to the right (count of ends)
            stack = []
            for i in range(n):
                while stack and not better(nums[stack[-1]], nums[i]):
                    stack.pop()
                left[i] = i - (stack[-1] if stack else -1)
                stack.append(i)
            stack = []
            for i in range(n - 1, -1, -1):
                while stack and better(nums[i], nums[stack[-1]]):
                    stack.pop()
                right[i] = (stack[-1] if stack else n) - i
                stack.append(i)
            return sum(nums[i] * pairs(left[i], right[i]) for i in range(n))

        # For the maximum, the element to the left wins ties (>=); for the minimum (<=).
        return contribution(lambda p, q: p >= q) + contribution(lambda p, q: p <= q)
