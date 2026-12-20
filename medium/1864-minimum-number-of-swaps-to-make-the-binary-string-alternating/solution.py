class Solution:
    def minSwaps(self, s: str) -> int:
        ones = s.count("1")
        zeros = len(s) - ones
        if abs(ones - zeros) > 1:
            return -1

        def swaps(first: str) -> int:
            # positions where s differs from the pattern first, other, first, ...
            wrong = 0
            for i, ch in enumerate(s):
                expected = first if i % 2 == 0 else ("1" if first == "0" else "0")
                if ch != expected:
                    wrong += 1
            return wrong // 2  # each swap fixes one misplaced '0' and one misplaced '1'

        best = float("inf")
        if zeros >= ones:
            best = min(best, swaps("0"))
        if ones >= zeros:
            best = min(best, swaps("1"))
        return int(best)
