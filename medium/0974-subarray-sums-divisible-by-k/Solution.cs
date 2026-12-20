public class Solution
{
    public int SubarraysDivByK(int[] nums, int k)
    {
        // count[r] = how many prefixes so far have sum ≡ r (mod k); the empty prefix has remainder 0.
        var count = new int[k];
        count[0] = 1;
        int prefix = 0, total = 0;
        foreach (int x in nums)
        {
            prefix = ((prefix + x) % k + k) % k; // keep the remainder non-negative
            total += count[prefix];
            count[prefix]++;
        }
        return total;
    }
}
