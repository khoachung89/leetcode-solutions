public class Solution
{
    public int[] FindOriginalArray(int[] changed)
    {
        if (changed.Length % 2 == 1) return new int[0];
        var count = new Dictionary<int, int>();
        foreach (var x in changed) count[x] = count.GetValueOrDefault(x) + 1;
        var keys = count.Keys.OrderBy(x => x).ToList();
        var original = new List<int>();
        // smallest first: the smallest value left can only be an original, never a double
        foreach (var x in keys)
        {
            int c = count[x];
            if (c == 0) continue;
            if (x == 0)
            {
                if (c % 2 == 1) return new int[0];
                for (int i = 0; i < c / 2; i++) original.Add(0);
                continue;
            }
            int d = count.GetValueOrDefault(2 * x);
            if (d < c) return new int[0];
            count[2 * x] = d - c;
            for (int i = 0; i < c; i++) original.Add(x);
        }
        return original.ToArray();
    }
}
