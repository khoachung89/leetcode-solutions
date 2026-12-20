public class Solution
{
    public int NumPairsDivisibleBy60(int[] time)
    {
        var count = new int[60]; // count[r] = songs seen with duration % 60 == r
        long pairs = 0;
        foreach (int t in time)
        {
            int r = t % 60;
            pairs += count[(60 - r) % 60];
            count[r]++;
        }
        return (int)pairs;
    }
}
