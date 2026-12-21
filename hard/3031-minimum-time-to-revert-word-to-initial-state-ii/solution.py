class Solution:
    def minimumTimeToInitialState(self, word: str, k: int) -> int:
        n = len(word)
        # z[i] = length of the longest common prefix of word and word[i:]
        z = [0] * n
        l = r = 0
        for i in range(1, n):
            if i < r:
                z[i] = min(r - i, z[i - l])
            while i + z[i] < n and word[z[i]] == word[i + z[i]]:
                z[i] += 1
            if i + z[i] > r:
                l, r = i, i + z[i]
        t = 1
        while t * k < n:
            i = t * k
            if z[i] == n - i:  # the kept suffix is a prefix of word
                return t
            t += 1
        return t
