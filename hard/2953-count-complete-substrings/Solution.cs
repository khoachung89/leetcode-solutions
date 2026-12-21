public class Solution
{
    public int CountCompleteSubstrings(string word, int k)
    {
        int total = 0, start = 0;
        for (int i = 1; i <= word.Length; i++)
        {
            if (i == word.Length || Math.Abs(word[i] - word[i - 1]) > 2)
            {
                total += CountIn(word, start, i, k);
                start = i;
            }
        }
        return total;
    }

    // Windows of length m * k (m distinct letters) inside word[lo, hi)
    // where every letter that appears does so exactly k times.
    private static int CountIn(string word, int lo, int hi, int k)
    {
        int n = hi - lo, res = 0;
        for (int m = 1; m <= 26 && (long)m * k <= n; m++)
        {
            int size = m * k;
            var freq = new int[26];
            int exact = 0; // letters whose count is exactly k
            for (int r = 0; r < n; r++)
            {
                int c = word[lo + r] - 'a';
                freq[c]++;
                if (freq[c] == k) exact++;
                else if (freq[c] == k + 1) exact--;
                if (r >= size)
                {
                    c = word[lo + r - size] - 'a';
                    freq[c]--;
                    if (freq[c] == k) exact++;
                    else if (freq[c] == k - 1) exact--;
                }
                if (r >= size - 1 && exact == m) res++;
            }
        }
        return res;
    }
}
