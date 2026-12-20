class Solution:
    def preimageSizeFZF(self, k: int) -> int:
        def zeros(x: int) -> int:  # trailing zeroes of x!
            total = 0
            while x:
                x //= 5
                total += x
            return total

        def first_with_at_least(t: int) -> int:  # smallest x with zeros(x) >= t
            lo, hi = 0, 5 * t  # zeros(5t) >= t
            while lo < hi:
                mid = (lo + hi) // 2
                if zeros(mid) >= t:
                    hi = mid
                else:
                    lo = mid + 1
            return lo

        # x values with exactly k zeroes form the range [first(k), first(k + 1)).
        return first_with_at_least(k + 1) - first_with_at_least(k)
