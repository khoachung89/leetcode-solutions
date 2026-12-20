public class Solution
{
    public int[] BuildArray(int[] nums)
    {
        int n = nums.Length;
        // Pack the new value into each slot as old + n * new; both are below n.
        for (int i = 0; i < n; i++) nums[i] += n * (nums[nums[i]] % n);
        for (int i = 0; i < n; i++) nums[i] /= n;
        return nums;
    }
}
