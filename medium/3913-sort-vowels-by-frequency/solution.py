class Solution:
    def sortVowels(self, s: str) -> str:
        vowels = "aeiou"
        freq = {}
        first = {}
        for i, ch in enumerate(s):
            if ch in vowels:
                freq[ch] = freq.get(ch, 0) + 1
                first.setdefault(ch, i)
        order = sorted(freq, key=lambda v: (-freq[v], first[v]))
        # The vowel slots are refilled with each vowel repeated freq times, in order.
        fill = "".join(v * freq[v] for v in order)
        result = list(s)
        j = 0
        for i, ch in enumerate(result):
            if ch in vowels:
                result[i] = fill[j]
                j += 1
        return "".join(result)
