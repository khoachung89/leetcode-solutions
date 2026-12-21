class Solution:
    def decryptMessage(self, s: str) -> str:
        words = []
        for token in s.split(" "):
            letters, key = token.split("#")
            shift = int(key) % 26
            words.append("".join(chr((ord(c) - 97 - shift) % 26 + 97) for c in letters))
        return " ".join(words)
