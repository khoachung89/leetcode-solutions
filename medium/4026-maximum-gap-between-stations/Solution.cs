public class Solution
{
    public int MaximumGap(string skill, string station)
    {
        int n = skill.Length, m = station.Length;
        // earliest[i]: leftmost station worker i can get when workers 0..i match greedily from the left.
        var earliest = new int[n];
        int j = 0;
        for (int i = 0; i < n; i++)
        {
            while (station[j] != skill[i]) j++;
            earliest[i] = j++;
        }
        // latest[i]: rightmost station worker i can get when workers i..n-1 match greedily from the right.
        var latest = new int[n];
        j = m - 1;
        for (int i = n - 1; i >= 0; i--)
        {
            while (station[j] != skill[i]) j--;
            latest[i] = j--;
        }
        int best = 0;
        for (int i = 1; i < n; i++) best = Math.Max(best, latest[i] - earliest[i - 1]);
        return best;
    }
}
