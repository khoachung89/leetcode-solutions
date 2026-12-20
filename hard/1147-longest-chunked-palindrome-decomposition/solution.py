class Solution:
    def longestDecomposition(self, text: str) -> int:
        # Greedy from both ends: peel off the shortest prefix that equals the suffix
        # of the same length, count it twice, and repeat on what is left in the middle.
        i, j = 0, len(text)  # remaining middle is text[i:j]
        chunks = 0
        while i < j:
            length = 1
            while 2 * length <= j - i and text[i:i + length] != text[j - length:j]:
                length += 1
            if 2 * length > j - i:
                return chunks + 1  # no matching pair: the whole middle is one chunk
            chunks += 2
            i += length
            j -= length
        return chunks
