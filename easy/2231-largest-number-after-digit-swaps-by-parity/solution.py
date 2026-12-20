class Solution:
    def largestInteger(self, num: int) -> int:
        digits = [int(c) for c in str(num)]
        # Digits of one parity can be freely rearranged among that parity's positions,
        # so give each parity its own digits in descending order.
        evens = sorted((d for d in digits if d % 2 == 0), reverse=True)
        odds = sorted((d for d in digits if d % 2 == 1), reverse=True)
        ei = oi = 0
        result = 0
        for d in digits:
            if d % 2 == 0:
                d = evens[ei]
                ei += 1
            else:
                d = odds[oi]
                oi += 1
            result = result * 10 + d
        return result
