public class Solution
{
    public int MaxProductDifference(int[] nums)
    {
        // Track the two largest and the two smallest values in one pass.
        int big1 = 0, big2 = 0, small1 = int.MaxValue, small2 = int.MaxValue;
        foreach (int x in nums)
        {
            if (x > big1) { big2 = big1; big1 = x; }
            else if (x > big2) big2 = x;
            if (x < small1) { small2 = small1; small1 = x; }
            else if (x < small2) small2 = x;
        }
        return big1 * big2 - small1 * small2;
    }
}
