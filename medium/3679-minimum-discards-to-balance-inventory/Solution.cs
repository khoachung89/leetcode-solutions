public class Solution
{
    public int MinArrivalsToDiscard(int[] arrivals, int w, int m)
    {
        int n = arrivals.Length;
        var kept = new bool[n];
        var count = new Dictionary<int, int>(); // kept items of each type inside the current window
        int discards = 0;
        for (int i = 0; i < n; i++)
        {
            // day i - w leaves the window [i - w + 1, i]
            if (i >= w && kept[i - w]) count[arrivals[i - w]]--;
            count.TryGetValue(arrivals[i], out int c);
            if (c >= m) discards++;
            else
            {
                count[arrivals[i]] = c + 1;
                kept[i] = true;
            }
        }
        return discards;
    }
}
