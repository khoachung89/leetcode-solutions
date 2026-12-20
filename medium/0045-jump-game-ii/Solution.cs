public class Solution
{
    public int Jump(int[] nums)
    {
        int jumps = 0;
        int currentEnd = 0; // farthest index reachable with `jumps` jumps
        int farthest = 0;   // farthest index reachable with `jumps + 1` jumps
        for (int i = 0; i < nums.Length - 1; i++) // no jump is needed from the last index
        {
            farthest = Math.Max(farthest, i + nums[i]);
            if (i == currentEnd) // this window is used up: take one more jump
            {
                jumps++;
                currentEnd = farthest;
            }
        }
        return jumps;
    }
}
