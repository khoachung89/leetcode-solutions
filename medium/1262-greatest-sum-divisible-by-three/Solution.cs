public class Solution
{
    public int MaxSumDivThree(int[] nums)
    {
        // best[r] = largest sum seen so far whose remainder mod 3 is r (-1 if none; sums are never negative).
        var best = new int[] { 0, -1, -1 };
        foreach (int x in nums)
        {
            var next = (int[])best.Clone();
            for (int r = 0; r < 3; r++)
            {
                if (best[r] < 0) continue;
                int cand = best[r] + x;
                if (cand > next[cand % 3]) next[cand % 3] = cand;
            }
            best = next;
        }
        return best[0];
    }
}
