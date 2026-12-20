class Solution:
    def greatestLetter(self, s: str) -> str:
        seen = set(s)
        for c in range(ord("Z"), ord("A") - 1, -1):  # from the greatest letter down
            if chr(c) in seen and chr(c + 32) in seen:
                return chr(c)
        return ""
