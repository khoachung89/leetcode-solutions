public class Solution
{
    public int[] NumSmallerByFrequency(string[] queries, string[] words)
    {
        const int size = 12;
        var cnt = new int[size];
        foreach (var w in words) cnt[F(w)]++;
        // greater[v] = number of words with f(word) > v
        var greater = new int[size];
        for (int v = size - 2; v >= 0; v--) greater[v] = greater[v + 1] + cnt[v + 1];
        var res = new int[queries.Length];
        for (int i = 0; i < queries.Length; i++) res[i] = greater[Math.Min(F(queries[i]), size - 1)];
        return res;
    }

    private static int F(string s)
    {
        char best = '{'; // just after 'z'
        int count = 0;
        foreach (char c in s)
        {
            if (c < best) { best = c; count = 1; }
            else if (c == best) count++;
        }
        return count;
    }
}
