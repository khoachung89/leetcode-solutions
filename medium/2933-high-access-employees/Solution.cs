public class Solution
{
    public IList<string> FindHighAccessEmployees(IList<IList<string>> access_times)
    {
        var times = new Dictionary<string, List<int>>(); // name -> minutes since midnight
        foreach (var entry in access_times)
        {
            string name = entry[0], hhmm = entry[1];
            int t = int.Parse(hhmm.Substring(0, 2)) * 60 + int.Parse(hhmm.Substring(2));
            if (!times.TryGetValue(name, out var list)) times[name] = list = new List<int>();
            list.Add(t);
        }
        var result = new List<string>();
        foreach (var (name, ts) in times)
        {
            ts.Sort();
            // Three accesses fit in one hour exactly when some window of three
            // consecutive sorted times spans less than 60 minutes.
            for (int i = 0; i + 2 < ts.Count; i++)
            {
                if (ts[i + 2] - ts[i] < 60)
                {
                    result.Add(name);
                    break;
                }
            }
        }
        return result;
    }
}
