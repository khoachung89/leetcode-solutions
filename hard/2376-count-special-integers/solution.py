class Solution:
    def countSpecialNumbers(self, n: int) -> int:
        digits = list(map(int, str(n)))
        L = len(digits)

        def perm(avail: int, take: int) -> int:
            # Ways to fill `take` ordered positions from `avail` unused digits.
            r = 1
            for i in range(take):
                r *= avail - i
            return r

        total = 0
        # Numbers with fewer digits than n: first digit 1-9, the rest distinct.
        for length in range(1, L):
            total += 9 * perm(9, length - 1)
        # Numbers with exactly L digits that are <= n: walk n's digits from the left.
        used = [False] * 10
        for i, d in enumerate(digits):
            for x in range(1 if i == 0 else 0, d):
                if not used[x]:
                    total += perm(10 - (i + 1), L - i - 1)
            if used[d]:
                return total  # n's own prefix repeats a digit: no more numbers to count
            used[d] = True
        return total + 1  # n itself has distinct digits
