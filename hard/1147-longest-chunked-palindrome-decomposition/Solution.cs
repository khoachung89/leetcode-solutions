public class Solution
{
    public int LongestDecomposition(string text)
    {
        // Greedy from both ends: peel off the shortest prefix that equals the suffix
        // of the same length, count it twice, and repeat on what is left in the middle.
        int i = 0, j = text.Length; // remaining middle is text[i, j)
        int chunks = 0;
        while (i < j)
        {
            int len = 1;
            while (2 * len <= j - i && string.CompareOrdinal(text, i, text, j - len, len) != 0) len++;
            if (2 * len > j - i) return chunks + 1; // no matching pair: the whole middle is one chunk
            chunks += 2;
            i += len;
            j -= len;
        }
        return chunks;
    }
}
