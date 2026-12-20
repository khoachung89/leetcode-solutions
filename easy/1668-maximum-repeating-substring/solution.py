class Solution:
    def maxRepeating(self, sequence: str, word: str) -> int:
        # If word repeated k times is a substring, so is word repeated k - 1 times,
        # so grow k until the repetition is no longer found.
        k = 0
        rep = word
        while rep in sequence:
            k += 1
            rep += word
        return k
