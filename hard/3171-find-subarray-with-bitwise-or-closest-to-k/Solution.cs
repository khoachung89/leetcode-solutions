public class Solution
{
    public int MinimumDifference(int[] nums, int k)
    {
        int best = int.MaxValue;
        var ors = new List<int>(); // distinct ORs of subarrays ending at the current index, increasing
        foreach (int x in nums)
        {
            var nxt = new List<int> { x };
            foreach (int v in ors)
            {
                int w = v | x;
                if (w != nxt[nxt.Count - 1]) nxt.Add(w);
            }
            ors = nxt;
            foreach (int v in ors) best = Math.Min(best, Math.Abs(k - v));
        }
        return best;
    }
}
