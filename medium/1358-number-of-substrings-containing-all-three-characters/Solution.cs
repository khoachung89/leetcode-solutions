public class Solution
{
    public int NumberOfSubstrings(string s)
    {
        // For each end index i, every start <= min(last a, last b, last c) works.
        int[] last = { -1, -1, -1 };
        int total = 0; // at most n(n+1)/2 ~ 1.25e9 for n = 5e4, fits in int
        for (int i = 0; i < s.Length; i++)
        {
            last[s[i] - 'a'] = i;
            total += Math.Min(last[0], Math.Min(last[1], last[2])) + 1; // 0 until all three appeared
        }
        return total;
    }
}
