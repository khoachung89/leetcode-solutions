class Solution:
    def numSplits(self, s: str) -> int:
        right = [0] * 26
        for c in s:
            right[ord(c) - 97] += 1
        right_distinct = sum(1 for k in right if k)
        left = [False] * 26
        left_distinct = 0
        ways = 0
        for c in s[:-1]:  # the split point moves past c
            k = ord(c) - 97
            if not left[k]:
                left[k] = True
                left_distinct += 1
            right[k] -= 1
            if right[k] == 0:
                right_distinct -= 1
            if left_distinct == right_distinct:
                ways += 1
        return ways
