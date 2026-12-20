class Solution:
    def maxVowels(self, s: str, k: int) -> int:
        vowels = set("aeiou")
        count = sum(1 for c in s[:k] if c in vowels)  # first window
        best = count
        for i in range(k, len(s)):
            # Slide: s[i] enters, s[i - k] leaves.
            count += (s[i] in vowels) - (s[i - k] in vowels)
            if count > best:
                best = count
        return best
