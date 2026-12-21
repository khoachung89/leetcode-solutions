public class Solution
{
    public int MinimumTimeToInitialState(string word, int k)
    {
        int n = word.Length;
        // z[i] = length of the longest common prefix of word and word[i..]
        var z = new int[n];
        int l = 0, r = 0;
        for (int i = 1; i < n; i++)
        {
            if (i < r) z[i] = Math.Min(r - i, z[i - l]);
            while (i + z[i] < n && word[z[i]] == word[i + z[i]]) z[i]++;
            if (i + z[i] > r) { l = i; r = i + z[i]; }
        }
        int t = 1;
        while ((long)t * k < n)
        {
            int i = t * k;
            if (z[i] == n - i) return t; // the kept suffix is a prefix of word
            t++;
        }
        return t;
    }
}
