class Solution:
    def mirrorFrequency(self, s: str) -> int:
        freq = {}
        for ch in s:
            freq[ch] = freq.get(ch, 0) + 1
        total = 0
        # letters: a<->z, ..., m<->n (13 pairs); digits: 0<->9, ..., 4<->5 (5 pairs)
        for i in range(13):
            total += abs(freq.get(chr(97 + i), 0) - freq.get(chr(122 - i), 0))
        for i in range(5):
            total += abs(freq.get(chr(48 + i), 0) - freq.get(chr(57 - i), 0))
        return total
