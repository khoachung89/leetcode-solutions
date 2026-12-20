public class Solution
{
    public int Candy(int[] ratings)
    {
        int n = ratings.Length;
        var candies = new int[n];
        Array.Fill(candies, 1);
        // left to right: beat the left neighbour when rated higher
        for (int i = 1; i < n; i++)
            if (ratings[i] > ratings[i - 1]) candies[i] = candies[i - 1] + 1;
        // right to left: beat the right neighbour too, keeping the left rule
        for (int i = n - 2; i >= 0; i--)
            if (ratings[i] > ratings[i + 1]) candies[i] = Math.Max(candies[i], candies[i + 1] + 1);
        return candies.Sum();
    }
}
