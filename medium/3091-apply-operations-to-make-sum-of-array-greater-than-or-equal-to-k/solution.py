class Solution:
    def minOperations(self, k: int) -> int:
        best = k - 1  # grow the single 1 up to k
        a = 1
        # final value a for every copy: (a - 1) increments, then ceil(k / a) - 1 duplications
        while a <= k:
            copies = (k + a - 1) // a
            best = min(best, (a - 1) + (copies - 1))
            if a - 1 > best:
                break  # increments alone already cost more than the best answer
            a += 1
        return best
