class Solution:
    def getSmallestString(self, n: int, k: int) -> str:
        # Fill from the right: each position takes as much value as it can (up to 'z'),
        # while leaving at least 1 for every position still to its left.
        res = ['a'] * n
        k -= n  # every position holds at least 'a' (value 1)
        i = n - 1
        while k > 0:
            add = min(25, k)
            res[i] = chr(ord('a') + add)
            k -= add
            i -= 1
        return ''.join(res)
