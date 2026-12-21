class Solution:
    def checkStrings(self, s1: str, s2: str) -> bool:
        # Any permutation of the even indexes (and of the odd indexes) is reachable,
        # so compare letter counts separately for each parity.
        cnt = [[0] * 26 for _ in range(2)]
        for i, (a, b) in enumerate(zip(s1, s2)):
            cnt[i & 1][ord(a) - 97] += 1
            cnt[i & 1][ord(b) - 97] -= 1
        return all(c == 0 for row in cnt for c in row)
