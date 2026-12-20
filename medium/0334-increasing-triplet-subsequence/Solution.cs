public class Solution
{
    public bool IncreasingTriplet(int[] nums)
    {
        long first = long.MaxValue, second = long.MaxValue;
        foreach (int x in nums)
        {
            if (x <= first) first = x; // smallest value seen so far
            else if (x <= second) second = x; // smallest value that has something smaller before it
            else return true; // x > second > (some earlier) first
        }
        return false;
    }
}
