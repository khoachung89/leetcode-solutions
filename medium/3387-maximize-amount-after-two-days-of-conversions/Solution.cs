public class Solution
{
    public double MaxAmount(string initialCurrency, IList<IList<string>> pairs1, double[] rates1,
                            IList<IList<string>> pairs2, double[] rates2)
    {
        var day1 = Values(initialCurrency, pairs1, rates1);
        var day2 = Values(initialCurrency, pairs2, rates2);
        double best = 1.0;
        foreach (var (c, amount) in day1)
        {
            if (day2.TryGetValue(c, out double back)) best = Math.Max(best, amount / back);
        }
        return best;
    }

    // value[c] = units of c bought by one unit of the start currency on that day's graph
    private static Dictionary<string, double> Values(string start, IList<IList<string>> pairs, double[] rates)
    {
        var graph = new Dictionary<string, List<(string, double)>>();
        void Link(string a, string b, double r)
        {
            if (!graph.TryGetValue(a, out var list)) graph[a] = list = new List<(string, double)>();
            list.Add((b, r));
        }
        for (int i = 0; i < pairs.Count; i++)
        {
            Link(pairs[i][0], pairs[i][1], rates[i]);
            Link(pairs[i][1], pairs[i][0], 1.0 / rates[i]);
        }
        var value = new Dictionary<string, double> { [start] = 1.0 };
        var stack = new Stack<string>();
        stack.Push(start);
        while (stack.Count > 0)
        {
            string cur = stack.Pop();
            if (!graph.TryGetValue(cur, out var edges)) continue;
            foreach (var (nxt, r) in edges)
            {
                if (!value.ContainsKey(nxt))
                {
                    value[nxt] = value[cur] * r;
                    stack.Push(nxt);
                }
            }
        }
        return value;
    }
}
