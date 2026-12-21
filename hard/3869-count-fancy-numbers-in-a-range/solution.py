class Solution:
    def countFancy(self, l: int, r: int) -> int:
        MAXS = 9 * 16  # largest digit sum of a number with at most 16 digits
        good_sum = [self._is_good(t) for t in range(MAXS + 1)]

        # ways[m][t]: strings of m digits (leading zeros allowed) whose digits add up to t
        ways = [[0] * (MAXS + 1) for _ in range(17)]
        ways[0][0] = 1
        for m in range(1, 17):
            for t in range(MAXS + 1):
                if ways[m - 1][t]:
                    for d in range(10):
                        if t + d <= MAXS:
                            ways[m][t + d] += ways[m - 1][t]

        def count_good_sum(n: int) -> int:
            """How many integers in [0, n] have a good digit sum."""
            if n < 0:
                return 0
            digits = list(map(int, str(n)))
            total, prefix = 0, 0
            for i, dig in enumerate(digits):
                m = len(digits) - i - 1
                for d in range(dig):  # put a smaller digit here, the rest is free
                    base = prefix + d
                    for t in range(MAXS + 1 - base):
                        if ways[m][t] and good_sum[base + t]:
                            total += ways[m][t]
                prefix += dig
            if good_sum[prefix]:  # n itself
                total += 1
            return total

        result = count_good_sum(r) - count_good_sum(l - 1)

        # good numbers are few (about a thousand): add those whose digit sum is not good
        goods = []

        def rising(x: int, last: int) -> None:
            goods.append(x)
            for d in range(last + 1, 10):
                rising(x * 10 + d, d)

        def falling(x: int, last: int, length: int) -> None:
            if length >= 2:  # single digits were already listed by rising
                goods.append(x)
            for d in range(last):
                falling(x * 10 + d, d, length + 1)

        for d in range(1, 10):
            rising(d, d)
            falling(d, d, 1)
        for g in goods:
            if l <= g <= r and not good_sum[sum(map(int, str(g)))]:
                result += 1
        return result

    @staticmethod
    def _is_good(x: int) -> bool:
        s = str(x)
        if len(s) == 1:
            return True
        pairs = list(zip(s, s[1:]))
        return all(a < b for a, b in pairs) or all(a > b for a, b in pairs)
