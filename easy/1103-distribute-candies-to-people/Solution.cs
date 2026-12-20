public class Solution
{
    public int[] DistributeCandies(int candies, int num_people)
    {
        var result = new int[num_people];
        int give = 1; // size of the next handout
        for (int i = 0; candies > 0; i++)
        {
            int amount = Math.Min(give, candies);
            result[i % num_people] += amount;
            candies -= amount;
            give++;
        }
        return result;
    }
}
