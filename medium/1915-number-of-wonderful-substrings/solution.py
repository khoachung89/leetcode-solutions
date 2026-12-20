class Solution:
    def wonderfulSubstrings(self, word: str) -> int:
        # count[mask] = how many prefixes have this parity mask (bit j = parity of letter 'a'+j).
        count = [0] * 1024
        count[0] = 1
        mask = 0
        total = 0
        for ch in word:
            mask ^= 1 << (ord(ch) - 97)
            total += count[mask]  # all parities even
            for j in range(10):
                total += count[mask ^ (1 << j)]  # exactly letter j odd
            count[mask] += 1
        return total
