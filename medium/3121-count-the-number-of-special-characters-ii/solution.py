class Solution:
    def numberOfSpecialChars(self, word: str) -> int:
        last_lower = [-1] * 26   # last index of each lowercase letter
        first_upper = [-1] * 26  # first index of each uppercase letter
        for i, ch in enumerate(word):
            if ch.islower():
                last_lower[ord(ch) - 97] = i
            elif first_upper[ord(ch) - 65] == -1:
                first_upper[ord(ch) - 65] = i
        return sum(
            1
            for c in range(26)
            if last_lower[c] != -1 and first_upper[c] != -1 and last_lower[c] < first_upper[c]
        )
