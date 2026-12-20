class Solution:
    def repeatedCharacter(self, s: str) -> str:
        seen = 0  # bit i set once letter chr(ord('a') + i) has appeared
        for ch in s:
            bit = 1 << (ord(ch) - 97)
            if seen & bit:
                return ch
            seen |= bit
        return ""  # unreachable: some letter always repeats
