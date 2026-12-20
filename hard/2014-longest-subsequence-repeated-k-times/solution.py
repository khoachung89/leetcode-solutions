from collections import Counter, deque


class Solution:
    def longestSubsequenceRepeatedK(self, s: str, k: int) -> str:
        freq = Counter(s)
        letters = sorted(c for c in freq if freq[c] >= k)  # only these can appear in the answer

        def repeated(t: str) -> bool:
            # is t * k a subsequence of s? greedy matching, wrapping around t
            i = reps = 0
            for ch in s:
                if ch == t[i]:
                    i += 1
                    if i == len(t):
                        i = 0
                        reps += 1
                        if reps == k:
                            return True
            return False

        ans = ""
        queue = deque([""])
        # BFS by length; within a length candidates come out in increasing order,
        # so the last valid one found is the longest and, among those, the largest
        while queue:
            cur = queue.popleft()
            for c in letters:
                nxt = cur + c
                if repeated(nxt):
                    ans = nxt
                    queue.append(nxt)
        return ans
