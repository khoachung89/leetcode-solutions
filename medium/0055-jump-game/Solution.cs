public class Solution
{
    public bool CanJump(int[] nums)
    {
        int reach = 0; // farthest index reachable so far
        for (int i = 0; i < nums.Length; i++)
        {
            if (i > reach) return false; // index i can never be reached
            reach = Math.Max(reach, i + nums[i]);
            if (reach >= nums.Length - 1) return true;
        }
        return true;
    }
}
