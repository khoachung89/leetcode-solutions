class Solution:
    def maximumLength(self, s: str) -> int:
        top = [[0, 0, 0] for _ in range(26)]  # three longest runs per letter, descending
        n = len(s)
        i = 0
        while i < n:
            j = i
            while j < n and s[j] == s[i]:
                j += 1
            run = j - i
            t = top[ord(s[i]) - 97]
            if run > t[2]:
                t[2] = run
                t.sort(reverse=True)
            i = j
        best = 0
        for a, b, c in top:
            best = max(best, a - 2, min(a - 1, b), c)
        return best if best > 0 else -1
