class Solution:
    def doesAliceWin(self, s: str) -> bool:
        # with v vowels: v odd -> Alice takes all; v even > 0 -> she leaves exactly one
        return any(c in "aeiou" for c in s)
