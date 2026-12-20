public class Solution
{
    public int GetLastMoment(int n, int[] left, int[] right)
    {
        // Meeting and turning around is the same as passing through, so each ant walks straight off.
        int last = 0;
        foreach (int p in left) last = Math.Max(last, p);
        foreach (int p in right) last = Math.Max(last, n - p);
        return last;
    }
}
