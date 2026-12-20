class Solution:
    def leastOpsExpressTarget(self, x: int, target: int) -> int:
        # Write target in base x and decide digit by digit from the lowest.
        # One copy of x^k costs k operators (x/x for k = 0 costs 2), counting its leading sign.
        # pos: cost of building the lower part exactly;
        # neg: cost of building (x^k - lower part), i.e. we overshoot and carry 1 upwards.
        pos = neg = 0
        k = 0
        while target:
            target, digit = divmod(target, x)
            if k == 0:
                pos = digit * 2
                neg = (x - digit) * 2
            else:
                pos, neg = (
                    min(digit * k + pos, (digit + 1) * k + neg),
                    min((x - digit) * k + pos, (x - digit - 1) * k + neg),
                )
            k += 1
        # Either stop, or pay one more x^k to absorb the carry. Drop the first sign.
        return min(pos, k + neg) - 1
