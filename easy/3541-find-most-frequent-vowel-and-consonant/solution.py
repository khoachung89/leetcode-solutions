class Solution:
    def maxFreqSum(self, s: str) -> int:
        count = [0] * 26
        for ch in s:
            count[ord(ch) - 97] += 1
        vowel = consonant = 0
        for i, c in enumerate(count):
            if chr(97 + i) in "aeiou":
                vowel = max(vowel, c)
            else:
                consonant = max(consonant, c)
        return vowel + consonant
