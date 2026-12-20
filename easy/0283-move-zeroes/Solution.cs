public class Solution
{
    public void MoveZeroes(int[] nums)
    {
        int write = 0; // nums[0..write) holds the non-zeros seen so far, in order
        for (int read = 0; read < nums.Length; read++)
        {
            if (nums[read] != 0)
            {
                (nums[write], nums[read]) = (nums[read], nums[write]);
                write++;
            }
        }
    }
}
