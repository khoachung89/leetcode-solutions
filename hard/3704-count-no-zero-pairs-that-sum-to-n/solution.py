class Solution:
    def countNoZeroPairs(self, n: int) -> int:
        digits = [int(c) for c in reversed(str(n))]  # least significant first
        L = len(digits)
        total = 0
        # fix how many digits a and b have; inside its length a number uses digits 1..9
        for la in range(1, L + 1):
            for lb in range(1, L + 1):
                ways = [1, 0]  # ways[carry] after the processed columns
                for i in range(L):
                    da = range(1, 10) if i < la else (0,)
                    db = range(1, 10) if i < lb else (0,)
                    nxt = [0, 0]
                    for carry in (0, 1):
                        if ways[carry] == 0:
                            continue
                        for x in da:
                            for y in db:
                                s = x + y + carry
                                if s % 10 == digits[i]:
                                    nxt[s // 10] += ways[carry]
                    ways = nxt
                total += ways[0]  # no carry may leave the top column
        return total
