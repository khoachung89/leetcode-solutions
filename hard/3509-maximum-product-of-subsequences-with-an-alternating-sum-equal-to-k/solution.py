from typing import List


class Solution:
    def maxProduct(self, nums: List[int], k: int, limit: int) -> int:
        total = sum(nums)
        if abs(k) > total:
            return -1  # the alternating sum can never get that far
        over = limit + 1  # every product above limit collapses to this value
        P = limit + 2
        # a state is (alternating sum, parity of the length, capped product), packed into one int
        # code = ((sum + total) * 2 + parity) * P + product; parity 1 means the next sign is minus
        states = set()
        for v in nums:
            new = set()
            start = ((v + total) * 2 + 1) * P + min(v, over)
            new.add(start)
            for code in states:
                prod = code % P
                rest = code // P
                parity = rest & 1
                s = (rest >> 1) - total
                if parity:
                    s -= v
                else:
                    s += v
                p = prod * v
                if p > limit:
                    p = over
                new.add(((s + total) * 2 + (parity ^ 1)) * P + p)
            states |= new
        best = -1
        for code in states:
            prod = code % P
            s = (code // P >> 1) - total
            if s == k and prod <= limit and prod > best:
                best = prod
        return best
