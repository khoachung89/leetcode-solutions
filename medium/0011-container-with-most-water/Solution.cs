public class Solution
{
    public int MaxArea(int[] height)
    {
        int left = 0, right = height.Length - 1, best = 0;
        while (left < right)
        {
            // Water level is limited by the shorter wall.
            best = Math.Max(best, (right - left) * Math.Min(height[left], height[right]));
            // Moving the taller wall can never help, so move the shorter one.
            if (height[left] < height[right]) left++;
            else right--;
        }
        return best;
    }
}
