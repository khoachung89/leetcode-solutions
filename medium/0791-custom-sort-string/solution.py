class Solution:
    def customSortString(self, order: str, s: str) -> str:
        # Counting sort with a custom alphabet: the letters of `order` first, in that order,
        # then every letter of s that order does not mention.
        count = {}
        for c in s:
            count[c] = count.get(c, 0) + 1
        parts = []
        for c in order:
            if c in count:
                parts.append(c * count.pop(c))
        for c, k in count.items():
            parts.append(c * k)
        return "".join(parts)
