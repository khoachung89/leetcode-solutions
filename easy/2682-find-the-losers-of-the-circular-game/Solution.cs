public class Solution
{
    public int[] CircularGameLosers(int n, int k)
    {
        var got = new bool[n]; // got[i]: friend i + 1 has held the ball
        int pos = 0, step = 1;
        while (!got[pos])
        {
            got[pos] = true;
            pos = (int)((pos + (long)step * k) % n);
            step++;
        }
        var losers = new List<int>();
        for (int i = 0; i < n; i++) if (!got[i]) losers.Add(i + 1);
        return losers.ToArray();
    }
}
