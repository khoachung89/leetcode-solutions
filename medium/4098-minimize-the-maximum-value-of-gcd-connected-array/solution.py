class Solution:
    def minimumMaxValue(self, n: int, index: int, value: int) -> int:
        if value == 1:
            return -1  # gcd(1, x) = 1, so 1 can have no neighbour

        def smallest_prime_factor(v: int) -> int:
            if v % 2 == 0:
                return 2
            f = 3
            while f * f <= v:
                if v % f == 0:
                    return f
                f += 2
            return v

        p = smallest_prime_factor(value)
        # Longest chain value > y1 > y2 > ... >= 2 with gcd > 1 between neighbours:
        # an even value steps down by 2; an odd value must first drop by p (to an even number).
        longest_below = value // 2 - 1 if value % 2 == 0 else (value - p) // 2
        if longest_below < index:
            return -1
        after = n - 1 - index
        if after == 0:
            return value
        if value % 2 == 0:
            return value + 2 * after
        return value + p + 2 * (after - 1)
