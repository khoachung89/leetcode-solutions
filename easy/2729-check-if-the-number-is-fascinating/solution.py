class Solution:
    def isFascinating(self, n: int) -> bool:
        joined = str(n) + str(2 * n) + str(3 * n)
        # nine digits, each of 1..9 exactly once
        return len(joined) == 9 and set(joined) == set("123456789")
