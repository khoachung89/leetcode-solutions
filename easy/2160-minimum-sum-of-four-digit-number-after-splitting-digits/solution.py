class Solution:
    def minimumSum(self, num: int) -> int:
        d = sorted(int(c) for c in str(num))
        # The two smallest digits take the tens places, the two largest the units.
        return (d[0] + d[1]) * 10 + d[2] + d[3]
