public class Solution
{
    public long CountInterestingSubarrays(IList<int> nums, int modulo, int k)
    {
        var seen = new Dictionary<int, int> { [0] = 1 }; // prefix count (mod modulo) -> how many prefixes have it
        int prefix = 0;
        long ans = 0;
        foreach (int x in nums)
        {
            if (x % modulo == k) prefix = (prefix + 1) % modulo;
            // need an earlier prefix p with (prefix - p) % modulo == k
            ans += seen.GetValueOrDefault(((prefix - k) % modulo + modulo) % modulo);
            seen[prefix] = seen.GetValueOrDefault(prefix) + 1;
        }
        return ans;
    }
}
