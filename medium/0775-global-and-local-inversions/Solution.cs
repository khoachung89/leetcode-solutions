public class Solution
{
    public bool IsIdealPermutation(int[] nums)
    {
        // Every local inversion is global, so the counts match exactly when there is no
        // non-adjacent inversion. For a permutation of 0..n-1 that means no value
        // may sit more than one place away from its own index.
        for (int i = 0; i < nums.Length; i++)
        {
            if (Math.Abs(nums[i] - i) > 1) return false;
        }
        return true;
    }
}
