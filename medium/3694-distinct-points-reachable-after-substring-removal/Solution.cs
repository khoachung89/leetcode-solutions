public class Solution
{
    public int DistinctPoints(string s, int k)
    {
        static int Sx(char c) => c == 'R' ? 1 : c == 'L' ? -1 : 0;
        static int Sy(char c) => c == 'U' ? 1 : c == 'D' ? -1 : 0;
        // The end point is (total move) - (move of the removed window),
        // so count the distinct moves of all windows of length k.
        long width = 2L * k + 1;
        int dx = 0, dy = 0;
        for (int i = 0; i < k; i++)
        {
            dx += Sx(s[i]);
            dy += Sy(s[i]);
        }
        var seen = new HashSet<long> { (dx + k) * width + (dy + k) };
        for (int i = k; i < s.Length; i++)
        {
            dx += Sx(s[i]) - Sx(s[i - k]);
            dy += Sy(s[i]) - Sy(s[i - k]);
            seen.Add((dx + k) * width + (dy + k));
        }
        return seen.Count;
    }
}
