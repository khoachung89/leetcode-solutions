class Solution:
    def removeAlmostEqualCharacters(self, word: str) -> int:
        changes = 0
        i = 1
        while i < len(word):
            if abs(ord(word[i]) - ord(word[i - 1])) <= 1:
                # Change word[i]; it can be made far from both neighbours,
                # so the pair (i, i+1) is fixed as well.
                changes += 1
                i += 2
            else:
                i += 1
        return changes
