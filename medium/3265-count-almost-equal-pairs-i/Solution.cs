public class Solution
{
    public int CountPairs(int[] nums)
    {
        // in sorted order the earlier number never has more digits, so it is enough
        // to swap digits of the later (larger) one; leading zeros may appear
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        var seen = new Dictionary<int, int>();
        int total = 0;
        foreach (int x in sorted)
        {
            var d = x.ToString().ToCharArray();
            var variants = new HashSet<int> { x };
            for (int i = 0; i < d.Length; i++)
                for (int j = i + 1; j < d.Length; j++)
                {
                    if (d[i] == d[j]) continue;
                    (d[i], d[j]) = (d[j], d[i]);
                    variants.Add(int.Parse(new string(d)));
                    (d[i], d[j]) = (d[j], d[i]);
                }
            foreach (int v in variants) total += seen.GetValueOrDefault(v);
            seen[x] = seen.GetValueOrDefault(x) + 1;
        }
        return total;
    }
}
