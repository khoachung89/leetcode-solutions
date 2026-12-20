public class Solution
{
    public bool CheckPossibility(int[] nums)
    {
        bool changed = false;
        int prev = nums[0]; // value of the previous element after any fix
        for (int i = 1; i < nums.Length; i++)
        {
            if (nums[i] >= prev)
            {
                prev = nums[i];
                continue;
            }
            // Drop at i: one change is allowed.
            if (changed) return false;
            changed = true;
            // Prefer lowering nums[i-1] to nums[i] when nums[i-2] <= nums[i];
            // otherwise raise nums[i] to prev, so prev stays as is.
            if (i < 2 || nums[i - 2] <= nums[i]) prev = nums[i];
        }
        return true;
    }
}
