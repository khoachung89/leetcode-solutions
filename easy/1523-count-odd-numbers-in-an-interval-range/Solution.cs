public class Solution
{
    public int CountOdds(int low, int high)
    {
        // odd numbers in [0, x] number (x + 1) / 2; subtract those in [0, low - 1]
        return (int)(((long)high + 1) / 2) - low / 2;
    }
}
