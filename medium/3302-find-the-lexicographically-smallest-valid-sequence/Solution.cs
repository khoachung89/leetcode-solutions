public class Solution
{
    public int[] ValidSequence(string word1, string word2)
    {
        int n = word1.Length, m = word2.Length;
        // suf[i] = length of the longest suffix of word2 that is a
        // subsequence of word1[i..] (greedy matching from the right)
        var suf = new int[n + 1];
        int j = m - 1;
        for (int i = n - 1; i >= 0; i--)
        {
            if (j >= 0 && word1[i] == word2[j]) j--;
            suf[i] = m - 1 - j;
        }

        var result = new List<int>();
        bool used = false; // has the one allowed mismatch been spent?
        j = 0;
        for (int i = 0; i < n && j < m; i++)
        {
            if (word1[i] == word2[j])
            {
                result.Add(i);
                j++;
            }
            else if (!used && suf[i + 1] >= m - j - 1)
            {
                // change word1[i]; the rest of word2 still fits after i
                result.Add(i);
                used = true;
                j++;
            }
        }
        return j == m ? result.ToArray() : Array.Empty<int>();
    }
}
