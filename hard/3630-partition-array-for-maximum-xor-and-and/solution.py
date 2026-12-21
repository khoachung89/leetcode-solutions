from typing import List


class Solution:
    def maximizeXorAndXor(self, nums: List[int]) -> int:
        n = len(nums)
        full = (1 << n) - 1
        # AND and XOR of every subset, built from the subset without its lowest bit
        and_of = [0] * (1 << n)
        xor_of = [0] * (1 << n)
        for mask in range(1, 1 << n):
            low = mask & -mask
            i = low.bit_length() - 1
            rest = mask ^ low
            xor_of[mask] = xor_of[rest] ^ nums[i]
            and_of[mask] = nums[i] if rest == 0 else and_of[rest] & nums[i]
        best = 0
        for b in range(1 << n):
            r = full ^ b
            t = xor_of[r]
            keep = ~t
            # linear basis of the remaining numbers restricted to bits where t is 0
            basis = []
            m = r
            while m:
                low = m & -m
                x = nums[low.bit_length() - 1] & keep
                m ^= low
                for v in basis:
                    x = min(x, x ^ v)
                if x:
                    basis.append(x)
                    basis.sort(reverse=True)
            mx = 0
            for v in basis:
                mx = max(mx, mx ^ v)
            # XOR(A) + XOR(C) = t + 2 * (bits of XOR(A) outside t)
            cand = and_of[b] + t + 2 * mx
            if cand > best:
                best = cand
        return best
