public class Solution
{
    public int LongestAwesome(string s)
    {
        // first[mask] = earliest prefix index whose digit-parity mask is `mask`
        var first = new int[1024];
        Array.Fill(first, -1);
        first[0] = 0;
        int mask = 0, best = 0;
        for (int i = 1; i <= s.Length; i++)
        {
            mask ^= 1 << (s[i - 1] - '0');
            if (first[mask] != -1) best = Math.Max(best, i - first[mask]);
            else first[mask] = i;
            for (int d = 0; d < 10; d++)
            {
                int j = first[mask ^ (1 << d)];
                if (j != -1) best = Math.Max(best, i - j);
            }
        }
        return best;
    }
}
