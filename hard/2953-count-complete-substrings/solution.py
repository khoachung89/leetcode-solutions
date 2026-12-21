class Solution:
    def countCompleteSubstrings(self, word: str, k: int) -> int:
        def count_in(seg: str) -> int:
            res = 0
            n = len(seg)
            for m in range(1, 27):  # number of distinct letters in the window
                size = m * k
                if size > n:
                    break
                freq = [0] * 26
                exact = 0  # letters whose count is exactly k
                for r in range(n):
                    c = ord(seg[r]) - 97
                    freq[c] += 1
                    if freq[c] == k:
                        exact += 1
                    elif freq[c] == k + 1:
                        exact -= 1
                    if r >= size:
                        c = ord(seg[r - size]) - 97
                        freq[c] -= 1
                        if freq[c] == k:
                            exact += 1
                        elif freq[c] == k - 1:
                            exact -= 1
                    if r >= size - 1 and exact == m:
                        res += 1
            return res

        total = 0
        start = 0
        for i in range(1, len(word) + 1):
            if i == len(word) or abs(ord(word[i]) - ord(word[i - 1])) > 2:
                total += count_in(word[start:i])
                start = i
        return total
