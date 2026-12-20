public class Solution
{
    public int SubarraySum(int[] nums, int k)
    {
        var seen = new Dictionary<int, int> { [0] = 1 }; // prefix sum -> how many prefixes have it
        int prefix = 0, count = 0;
        foreach (int x in nums)
        {
            prefix += x; // |prefix| <= 2 * 10^4 * 1000, fits in int
            // A subarray ending here sums to k when an earlier prefix equals prefix - k.
            if (seen.TryGetValue(prefix - k, out int c)) count += c;
            seen.TryGetValue(prefix, out int p);
            seen[prefix] = p + 1;
        }
        return count;
    }
}
