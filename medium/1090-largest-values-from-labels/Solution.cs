public class Solution
{
    public int LargestValsFromLabels(int[] values, int[] labels, int numWanted, int useLimit)
    {
        var order = Enumerable.Range(0, values.Length).OrderByDescending(i => values[i]).ToArray();
        var used = new Dictionary<int, int>(); // label -> items taken with that label
        int total = 0, taken = 0;
        foreach (int i in order)
        {
            if (taken == numWanted) break;
            used.TryGetValue(labels[i], out int u);
            if (u < useLimit) // skip labels that are full
            {
                used[labels[i]] = u + 1;
                total += values[i];
                taken++;
            }
        }
        return total;
    }
}
