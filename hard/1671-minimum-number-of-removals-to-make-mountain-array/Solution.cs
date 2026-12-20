public class Solution
{
    // length[i] = longest strictly increasing subsequence of seq ending at i.
    private static int[] LisEndingAt(int[] seq)
    {
        var tails = new List<int>(); // tails[k] = smallest last value of an increasing run of length k + 1
        var length = new int[seq.Length];
        for (int i = 0; i < seq.Length; i++)
        {
            int x = seq[i], lo = 0, hi = tails.Count;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (tails[mid] < x) lo = mid + 1;
                else hi = mid;
            }
            if (lo == tails.Count) tails.Add(x);
            else tails[lo] = x;
            length[i] = lo + 1;
        }
        return length;
    }

    public int MinimumMountainRemovals(int[] nums)
    {
        int n = nums.Length;
        var up = LisEndingAt(nums);
        var reversed = (int[])nums.Clone();
        Array.Reverse(reversed);
        var down = LisEndingAt(reversed);
        Array.Reverse(down); // longest decreasing run starting at i
        int best = 0;
        for (int i = 1; i < n - 1; i++)
        {
            if (up[i] > 1 && down[i] > 1) best = Math.Max(best, up[i] + down[i] - 1);
        }
        return n - best;
    }
}
