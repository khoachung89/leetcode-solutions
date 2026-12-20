class Solution:
    def sortVowels(self, s: str) -> str:
        vowels = set("aeiouAEIOU")
        # Collect the vowels and sort them by character code (uppercase first).
        picked = sorted(ch for ch in s if ch in vowels)
        chars = list(s)
        k = 0
        for i, ch in enumerate(chars):
            if ch in vowels:
                chars[i] = picked[k]
                k += 1
        return "".join(chars)
