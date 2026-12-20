public class Solution
{
    public int DistributeCandies(int[] candyType)
    {
        // She may eat n / 2 candies, and can never get more kinds than exist.
        return Math.Min(new HashSet<int>(candyType).Count, candyType.Length / 2);
    }
}
