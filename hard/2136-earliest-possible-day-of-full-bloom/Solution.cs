public class Solution
{
    public int EarliestFullBloom(int[] plantTime, int[] growTime)
    {
        var order = Enumerable.Range(0, plantTime.Length).ToArray();
        Array.Sort(order, (a, b) => growTime[b].CompareTo(growTime[a]));
        int day = 0, bloom = 0;
        foreach (int i in order)
        {
            day += plantTime[i];
            bloom = Math.Max(bloom, day + growTime[i]);
        }
        return bloom;
    }
}
