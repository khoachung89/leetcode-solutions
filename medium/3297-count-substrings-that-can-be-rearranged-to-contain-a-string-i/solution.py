class Solution:
    def validSubstringCount(self, word1: str, word2: str) -> int:
        need = [0] * 26
        for c in word2:
            need[ord(c) - 97] += 1
        missing = len(word2)  # letters of word2 not yet covered by the window
        n = len(word1)
        result = 0
        right = 0  # window is word1[left:right]
        for left in range(n):
            while right < n and missing > 0:
                c = ord(word1[right]) - 97
                if need[c] > 0:
                    missing -= 1
                need[c] -= 1
                right += 1
            if missing > 0:
                break  # no window starting here (or later) covers word2
            result += n - right + 1  # any end from right-1 to n-1 works
            c = ord(word1[left]) - 97
            need[c] += 1
            if need[c] > 0:
                missing += 1
        return result
