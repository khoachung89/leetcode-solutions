from typing import List


class Solution:
    def extremumRatioSum(self, nums: List[int]) -> float:
        n = len(nums)
        total = float(n)  # every single-element subarray has ratio 1
        # divide and conquer over [lo, hi]; each step adds the subarrays crossing mid
        stack = [(0, n - 1)]
        while stack:
            lo, hi = stack.pop()
            if lo >= hi:
                continue
            mid = (lo + hi) // 2
            stack.append((lo, mid))
            stack.append((mid + 1, hi))
            m = hi - mid
            RM = [0] * m  # prefix max of the right half
            Rm = [0] * m  # prefix min of the right half
            PB = [0.0] * (m + 1)  # prefix sums of RM / Rm
            PM = [0.0] * (m + 1)  # prefix sums of RM
            PI = [0.0] * (m + 1)  # prefix sums of 1 / Rm
            mx, mn = 0, 1 << 60
            for t in range(m):
                x = nums[mid + 1 + t]
                if x > mx:
                    mx = x
                if x < mn:
                    mn = x
                RM[t], Rm[t] = mx, mn
                PB[t + 1] = PB[t] + mx / mn
                PM[t + 1] = PM[t] + mx
                PI[t + 1] = PI[t] + 1.0 / mn
            LM, Lm = 0, 1 << 60
            p1 = p2 = 0  # first right index whose max exceeds LM / whose min is below Lm
            for l in range(mid, lo - 1, -1):
                x = nums[l]
                if x > LM:
                    LM = x
                if x < Lm:
                    Lm = x
                while p1 < m and RM[p1] <= LM:
                    p1 += 1
                while p2 < m and Rm[p2] >= Lm:
                    p2 += 1
                a, b = min(p1, p2), max(p1, p2)
                total += a * LM / Lm  # max and min both from the left half
                total += PB[m] - PB[b]  # max and min both from the right half
                if p1 < p2:  # max from the right, min from the left
                    total += (PM[b] - PM[a]) / Lm
                else:  # max from the left, min from the right
                    total += LM * (PI[b] - PI[a])
        return total
