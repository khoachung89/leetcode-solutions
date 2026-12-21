class Solution:
    def isSubstringPresent(self, s: str) -> bool:
        pairs = {s[i:i + 2] for i in range(len(s) - 1)}
        # every length-2 piece of reverse(s) is some pair of s read backwards
        return any(p[::-1] in pairs for p in pairs)
