public class Solution
{
    public int MinimumCardPickup(int[] cards)
    {
        var last = new Dictionary<int, int>(); // card value -> latest index seen
        int best = cards.Length + 1;
        for (int i = 0; i < cards.Length; i++)
        {
            int v = cards[i];
            if (last.TryGetValue(v, out int prev)) best = Math.Min(best, i - prev + 1);
            last[v] = i;
        }
        return best <= cards.Length ? best : -1;
    }
}
