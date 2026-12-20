public class Solution
{
    public int MaxSumMinProduct(int[] nums)
    {
        int n = nums.Length;
        var prefix = new long[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
        // The product can reach 10^19, above long.MaxValue but below ulong.MaxValue.
        ulong best = 0;
        var stack = new Stack<int>(); // indexes with strictly increasing values
        for (int i = 0; i <= n; i++)
        {
            int cur = i < n ? nums[i] : 0; // sentinel 0 flushes the stack
            while (stack.Count > 0 && nums[stack.Peek()] >= cur)
            {
                int k = stack.Pop();
                // nums[k] is the minimum of the widest window (left, i - 1)
                int left = stack.Count > 0 ? stack.Peek() + 1 : 0;
                ulong product = (ulong)nums[k] * (ulong)(prefix[i] - prefix[left]);
                if (product > best) best = product;
            }
            stack.Push(i);
        }
        return (int)(best % 1_000_000_007UL);
    }
}
