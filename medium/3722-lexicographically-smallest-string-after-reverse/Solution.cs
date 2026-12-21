public class Solution
{
    public string LexSmallest(string s)
    {
        int n = s.Length;
        string best = s;
        for (int k = 1; k <= n; k++)
        {
            // reverse the first k characters
            var a = s.Substring(0, k).ToCharArray();
            Array.Reverse(a);
            string cand = new string(a) + s.Substring(k);
            if (string.CompareOrdinal(cand, best) < 0) best = cand;
            // reverse the last k characters
            var b = s.Substring(n - k).ToCharArray();
            Array.Reverse(b);
            cand = s.Substring(0, n - k) + new string(b);
            if (string.CompareOrdinal(cand, best) < 0) best = cand;
        }
        return best;
    }
}
