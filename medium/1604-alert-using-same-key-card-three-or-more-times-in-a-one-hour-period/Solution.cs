public class Solution
{
    public IList<string> AlertNames(string[] keyName, string[] keyTime)
    {
        // Group every badge use by worker, as minutes since midnight.
        var uses = new Dictionary<string, List<int>>();
        for (int i = 0; i < keyName.Length; i++)
        {
            string t = keyTime[i];
            int minutes = int.Parse(t.Substring(0, 2)) * 60 + int.Parse(t.Substring(3));
            if (!uses.TryGetValue(keyName[i], out var list))
            {
                list = new List<int>();
                uses[keyName[i]] = list;
            }
            list.Add(minutes);
        }
        var result = new List<string>();
        foreach (var (name, times) in uses)
        {
            times.Sort();
            // Three uses within an hour exist iff some use and the one two places later are <= 60 apart.
            for (int i = 2; i < times.Count; i++)
            {
                if (times[i] - times[i - 2] <= 60)
                {
                    result.Add(name);
                    break;
                }
            }
        }
        result.Sort(string.CompareOrdinal);
        return result;
    }
}
