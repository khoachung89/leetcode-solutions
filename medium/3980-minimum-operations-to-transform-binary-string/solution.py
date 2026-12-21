class Solution:
    def minOperations(self, s1: str, s2: str) -> int:
        n = len(s1)
        pairs = 0  # pair-clear operations needed
        i = 0
        while i < n:
            if s1[i] == "1" and s2[i] == "0":  # this 1 can only vanish through a pair clear
                if n == 1:
                    return -1
                pairs += 1  # greedily clear (i, i+1), or (n-2, n-1) at the end
                i += 2
            else:
                i += 1
        # each pair clear forces two extra sets; the rest is the change in the number of 1s
        return 3 * pairs + s2.count("1") - s1.count("1")
