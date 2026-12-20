class Solution:
    def checkIfPangram(self, sentence: str) -> bool:
        seen = 0
        for ch in sentence:
            seen |= 1 << (ord(ch) - 97)  # one bit per letter
        return seen == (1 << 26) - 1
