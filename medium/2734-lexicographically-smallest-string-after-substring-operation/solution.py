class Solution:
    def smallestString(self, s: str) -> str:
        chars = list(s)
        n = len(chars)
        i = 0
        while i < n and chars[i] == "a":
            i += 1
        if i == n:
            # Only 'a's: the operation must still be applied, so hurt the last position least.
            chars[-1] = "z"
            return "".join(chars)
        while i < n and chars[i] != "a":
            chars[i] = chr(ord(chars[i]) - 1)
            i += 1
        return "".join(chars)
