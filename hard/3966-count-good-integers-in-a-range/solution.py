class Solution:
    def goodIntegers(self, l: int, r: int, k: int) -> int:
        def count_upto(x: int) -> int:
            """Good integers in [1, x]."""
            if x <= 0:
                return 0
            digits = list(map(int, str(x)))
            L = len(digits)
            # ways[len][d]: good digit strings of length len starting with digit d
            ways = [[0] * 10 for _ in range(L + 1)]
            for d in range(10):
                ways[1][d] = 1
            for ln in range(2, L + 1):
                for d in range(10):
                    ways[ln][d] = sum(ways[ln - 1][e] for e in range(10) if abs(d - e) <= k)
            total = 0
            # shorter numbers (no leading zero)
            for ln in range(1, L):
                total += sum(ways[ln][d] for d in range(1, 10))
            # same length, walk the tight prefix
            prev = -1
            for i in range(L):
                start = 1 if i == 0 else 0
                for d in range(start, digits[i]):
                    if prev == -1 or abs(d - prev) <= k:
                        total += ways[L - i][d]
                if prev != -1 and abs(digits[i] - prev) > k:
                    return total
                prev = digits[i]
            return total + 1  # x itself is good

        return count_upto(r) - count_upto(l - 1)
