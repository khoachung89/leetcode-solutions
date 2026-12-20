public class Solution
{
    public IList<string> InvalidTransactions(string[] transactions)
    {
        int n = transactions.Length;
        var names = new string[n];
        var cities = new string[n];
        var times = new int[n];
        var amounts = new int[n];
        var byName = new Dictionary<string, List<int>>(); // name -> indexes of its transactions
        for (int i = 0; i < n; i++)
        {
            var parts = transactions[i].Split(',');
            names[i] = parts[0];
            times[i] = int.Parse(parts[1]);
            amounts[i] = int.Parse(parts[2]);
            cities[i] = parts[3];
            if (!byName.TryGetValue(names[i], out var list)) byName[names[i]] = list = new List<int>();
            list.Add(i);
        }
        var result = new List<string>();
        for (int i = 0; i < n; i++)
        {
            bool bad = amounts[i] > 1000;
            if (!bad)
            {
                foreach (int o in byName[names[i]])
                {
                    if (cities[o] != cities[i] && Math.Abs(times[o] - times[i]) <= 60)
                    {
                        bad = true;
                        break;
                    }
                }
            }
            if (bad) result.Add(transactions[i]);
        }
        return result;
    }
}
