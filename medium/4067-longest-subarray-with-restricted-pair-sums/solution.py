from typing import List


class Solution:
    def maxSubarray(self, nums: List[int]) -> int:
        top = max(nums)
        cnt = [0] * (top + 1)

        def ok(a: int, b: int) -> bool:
            # value pair a <= b with a + b <= top: can a + b == c be formed in the window?
            if a == b:
                if cnt[a] < 2:
                    return False
            elif cnt[a] == 0 or cnt[b] == 0:
                return False
            return cnt[a + b] > 0

        def touching(v: int) -> int:
            # bad value pairs that involve v as an addend or as the sum
            total = 0
            for a in range(1, top - v + 1):
                lo, hi = (a, v) if a < v else (v, a)
                if ok(lo, hi):
                    total += 1
            for a in range(1, v // 2 + 1):
                if ok(a, v - a):
                    total += 1
            return total

        bad = 0

        def change(v: int, delta: int) -> None:
            nonlocal bad
            bad -= touching(v)
            cnt[v] += delta
            bad += touching(v)

        best = 0
        left = 0
        for right, x in enumerate(nums):
            change(x, 1)
            while bad > 0:
                change(nums[left], -1)
                left += 1
            best = max(best, right - left + 1)
        return best
