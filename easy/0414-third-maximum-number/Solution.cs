public class Solution
{
    public int ThirdMax(int[] nums)
    {
        int? first = null, second = null, third = null; // three largest distinct values
        foreach (int x in nums)
        {
            if (x == first || x == second || x == third) continue;
            if (first == null || x > first)
            {
                third = second;
                second = first;
                first = x;
            }
            else if (second == null || x > second)
            {
                third = second;
                second = x;
            }
            else if (third == null || x > third)
            {
                third = x;
            }
        }
        return third ?? first!.Value;
    }
}
