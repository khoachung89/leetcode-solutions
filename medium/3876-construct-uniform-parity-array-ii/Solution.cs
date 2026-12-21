public class Solution
{
    public bool UniformArray(int[] nums1)
    {
        // All even: keep everything. Otherwise we need all odd, which works exactly
        // when the smallest value is odd (every even value can then subtract it).
        bool allEven = true;
        int min = int.MaxValue;
        foreach (int v in nums1)
        {
            if (v % 2 != 0) allEven = false;
            if (v < min) min = v;
        }
        return allEven || min % 2 == 1;
    }
}
