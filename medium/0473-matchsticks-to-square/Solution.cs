public class Solution
{
    private int[] sticks = Array.Empty<int>();
    private readonly long[] sides = new long[4];
    private long side;

    public bool Makesquare(int[] matchsticks)
    {
        long total = matchsticks.Sum(x => (long)x);
        if (matchsticks.Length < 4 || total % 4 != 0) return false;
        side = total / 4;
        sticks = matchsticks.OrderByDescending(x => x).ToArray(); // long sticks first fail fast
        if (sticks[0] > side) return false;
        Array.Clear(sides);
        return Place(0);
    }

    private bool Place(int i)
    {
        if (i == sticks.Length) return true; // all sums equal `side` because the total is 4 * side
        for (int s = 0; s < 4; s++)
        {
            if (sides[s] + sticks[i] > side) continue;
            bool seen = false; // same length as an earlier side: same subtree
            for (int t = 0; t < s; t++) if (sides[t] == sides[s]) seen = true;
            if (seen) continue;
            sides[s] += sticks[i];
            if (Place(i + 1)) return true;
            sides[s] -= sticks[i];
        }
        return false;
    }
}
