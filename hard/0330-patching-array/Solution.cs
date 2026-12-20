public class Solution
{
    public int MinPatches(int[] nums, int n)
    {
        long miss = 1; // every sum in [1, miss) is reachable; long because it can pass int.MaxValue
        int i = 0, patches = 0;
        while (miss <= n)
        {
            if (i < nums.Length && nums[i] <= miss)
                miss += nums[i++]; // extends reach to [1, miss + nums[i])
            else
            {
                miss += miss; // patch with miss itself: doubles the reach
                patches++;
            }
        }
        return patches;
    }
}
