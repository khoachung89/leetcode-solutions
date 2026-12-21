from typing import List


class Solution:
    def balancedSplits(self, s: str, queries: List[str]) -> List[int]:
        n = len(s)
        first = [-1] * 26
        last = [-1] * 26
        for i, ch in enumerate(s):
            c = ord(ch) - 97
            if first[c] < 0:
                first[c] = i
            last[c] = i

        def solve(lo, hi):
            letters = [c for c in range(lo, hi + 1) if first[c] >= 0]
            # f(i) = (distinct on the left) - (distinct on the right) never decreases
            # and only changes at a first or a last occurrence, so the first zero
            # can only sit at 0 or at one of those positions.
            cands = {0}
            for c in letters:
                cands.add(first[c])
                cands.add(last[c])
            for i in sorted(cands):
                if i > n - 2:
                    break
                left = sum(1 for c in letters if first[c] <= i)
                right = sum(1 for c in letters if last[c] > i)
                if left == right:
                    return i
                if left > right:  # f only grows from here
                    break
            return -1

        memo = {}
        ans = []
        for q in queries:
            if q not in memo:
                memo[q] = solve(ord(q[0]) - 97, ord(q[1]) - 97)
            ans.append(memo[q])
        return ans
