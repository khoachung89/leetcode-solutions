public class Solution
{
    public int LongestSubsequence(int[] nums)
    {
        int best = 0;
        var tails = new List<int>();
        // A non-zero AND means some bit is set in every chosen element.
        for (int b = 0; b < 30; b++)
        {
            tails.Clear(); // tails[L] = smallest last value of an increasing run of length L + 1
            foreach (int x in nums)
            {
                if (((x >> b) & 1) == 0) continue;
                int lo = 0, hi = tails.Count; // first tail >= x
                while (lo < hi)
                {
                    int mid = (lo + hi) / 2;
                    if (tails[mid] < x) lo = mid + 1;
                    else hi = mid;
                }
                if (lo == tails.Count) tails.Add(x);
                else tails[lo] = x;
            }
            best = Math.Max(best, tails.Count);
        }
        return best;
    }
}
