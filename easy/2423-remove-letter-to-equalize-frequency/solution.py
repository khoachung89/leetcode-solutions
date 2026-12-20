class Solution:
    def equalFrequency(self, word: str) -> bool:
        count = [0] * 26
        for ch in word:
            count[ord(ch) - 97] += 1
        # Try removing one copy of each letter that occurs, and test whether the rest is balanced.
        for c in range(26):
            if count[c] == 0:
                continue
            count[c] -= 1
            left = {f for f in count if f > 0}
            count[c] += 1
            if len(left) <= 1:  # empty means the word was one letter long
                return True
        return False
