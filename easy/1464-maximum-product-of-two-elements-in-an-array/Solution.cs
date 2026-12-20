public class Solution
{
    public int MaxProduct(int[] nums)
    {
        // Track the two largest values in one pass.
        int first = 0, second = 0;
        foreach (int x in nums)
        {
            if (x > first)
            {
                second = first;
                first = x;
            }
            else if (x > second)
            {
                second = x;
            }
        }
        return (first - 1) * (second - 1);
    }
}
