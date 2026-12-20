public class Solution
{
    public int MinSetSize(int[] arr)
    {
        var count = new Dictionary<int, int>();
        foreach (int x in arr) count[x] = count.GetValueOrDefault(x) + 1;
        int removed = 0, chosen = 0;
        foreach (int f in count.Values.OrderByDescending(v => v))
        {
            removed += f;
            chosen++;
            if (2 * removed >= arr.Length) break;
        }
        return chosen;
    }
}
