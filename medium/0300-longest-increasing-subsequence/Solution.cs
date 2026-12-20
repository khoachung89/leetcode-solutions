public class Solution
{
    public int LengthOfLIS(int[] nums)
    {
        // tails[k] = smallest possible last value of a strictly increasing
        // subsequence of length k + 1 seen so far. tails[0..len) stays sorted.
        var tails = new int[nums.Length];
        int len = 0;
        foreach (int x in nums)
        {
            int lo = 0, hi = len; // first tail >= x
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (tails[mid] < x) lo = mid + 1;
                else hi = mid;
            }
            tails[lo] = x;
            if (lo == len) len++;
        }
        return len;
    }
}
