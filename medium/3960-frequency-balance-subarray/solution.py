from typing import List


class Solution:
    def getLength(self, nums: List[int]) -> int:
        ids = {}
        a = [ids.setdefault(x, len(ids)) for x in nums]
        n, m = len(a), len(ids)
        best = 0
        for i in range(n):
            count = [0] * m           # value -> occurrences in nums[i..j]
            freq_of = [0] * (n + 2)   # occurrences -> number of values
            distinct = top = 0
            for j in range(i, n):
                c = count[a[j]]
                if c == 0:
                    distinct += 1
                else:
                    freq_of[c] -= 1
                count[a[j]] = c + 1
                freq_of[c + 1] += 1
                top = max(top, c + 1)
                if distinct == 1:
                    ok = True
                else:
                    ok = (top % 2 == 0 and freq_of[top] > 0 and freq_of[top // 2] > 0
                          and freq_of[top] + freq_of[top // 2] == distinct)
                if ok:
                    best = max(best, j - i + 1)
        return best
