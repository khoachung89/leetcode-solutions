public class Solution
{
    public int GarbageCollection(string[] garbage, int[] travel)
    {
        int total = 0;
        var last = new Dictionary<char, int> { ['M'] = 0, ['P'] = 0, ['G'] = 0 }; // last house index per kind
        for (int i = 0; i < garbage.Length; i++)
        {
            total += garbage[i].Length; // one minute per unit of garbage
            foreach (char kind in garbage[i]) last[kind] = i;
        }
        // prefix[i] = minutes to drive from house 0 to house i
        var prefix = new int[garbage.Length];
        for (int i = 0; i < travel.Length; i++) prefix[i + 1] = prefix[i] + travel[i];
        foreach (int i in last.Values) total += prefix[i];
        return total;
    }
}
