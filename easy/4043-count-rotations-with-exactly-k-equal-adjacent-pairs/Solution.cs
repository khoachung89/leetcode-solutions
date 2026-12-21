public class Solution
{
    public int CountRotations(string s, int k)
    {
        int n = s.Length;
        // equal neighbours around the circle; a rotation starting at r cuts only the pair (r-1, r)
        var same = new int[n];
        int total = 0;
        for (int i = 0; i < n; i++)
        {
            same[i] = s[i] == s[(i + 1) % n] ? 1 : 0;
            total += same[i];
        }
        int res = 0;
        for (int r = 0; r < n; r++)
        {
            if (total - same[(r - 1 + n) % n] == k) res++;
        }
        return res;
    }
}
