public class Solution
{
    public int MinCost(int[] nums)
    {
        int n = nums.Length;
        // State (i, j): nums[j] is the one element carried over and nums[i..] is untouched.
        // i is always odd: 1, 3, 5, ...  Start from the last such i that is <= n.
        int last = n % 2 == 1 ? n : n - 1;
        int[] nxt;
        if (last == n) nxt = (int[])nums.Clone(); // nothing left but the carried element
        else
        {
            nxt = new int[n - 1];
            for (int j = 0; j < n - 1; j++) nxt[j] = Math.Max(nums[j], nums[n - 1]);
        }
        for (int i = last - 2; i >= 1; i -= 2)
        {
            int a = nums[i], b = nums[i + 1];
            var cur = new int[i];
            for (int j = 0; j < i; j++)
            {
                int c = nums[j];
                cur[j] = Math.Min(
                    Math.Max(a, b) + nxt[j],                 // remove nums[i], nums[i+1]; keep nums[j]
                    Math.Min(Math.Max(c, a) + nxt[i + 1],    // keep nums[i+1]
                             Math.Max(c, b) + nxt[i]));      // keep nums[i]
            }
            nxt = cur;
        }
        return nxt[0];
    }
}
