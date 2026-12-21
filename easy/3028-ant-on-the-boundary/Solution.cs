public class Solution
{
    public int ReturnToBoundaryCount(int[] nums)
    {
        int position = 0, returns = 0;
        foreach (int step in nums)
        {
            position += step;
            if (position == 0) returns++; // back on the boundary after this move
        }
        return returns;
    }
}
