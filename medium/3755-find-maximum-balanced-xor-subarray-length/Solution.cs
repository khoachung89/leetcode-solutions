public class Solution
{
    public int MaxBalancedSubarray(int[] nums)
    {
        // A subarray (i, j] is balanced when the prefix states at i and j are equal:
        // same prefix XOR and same (evens - odds) balance.
        var first = new Dictionary<(int, int), int> { [(0, 0)] = 0 };
        int xor = 0, bal = 0, best = 0;
        for (int j = 1; j <= nums.Length; j++)
        {
            int x = nums[j - 1];
            xor ^= x;
            bal += x % 2 == 0 ? 1 : -1;
            var key = (xor, bal);
            if (first.TryGetValue(key, out int at)) best = Math.Max(best, j - at);
            else first[key] = j;
        }
        return best;
    }
}
