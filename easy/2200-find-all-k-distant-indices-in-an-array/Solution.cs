public class Solution
{
    public IList<int> FindKDistantIndices(int[] nums, int key, int k)
    {
        int n = nums.Length;
        var result = new List<int>();
        int next = 0; // smallest index not yet added
        for (int j = 0; j < n; j++)
        {
            if (nums[j] != key) continue;
            // Every index within k of j qualifies; skip the ones already added.
            int hi = Math.Min(n - 1, j + k);
            for (int i = Math.Max(next, j - k); i <= hi; i++) result.Add(i);
            next = Math.Max(next, hi + 1);
        }
        return result;
    }
}
