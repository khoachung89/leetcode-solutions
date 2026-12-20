public class Solution
{
    private readonly Dictionary<string, string> parent = new();
    private readonly Dictionary<string, double> weight = new(); // weight[x] = x / parent[x]

    // Returns the root of x and makes weight[x] = x / root.
    private string Find(string x)
    {
        string p = parent[x];
        if (p != x)
        {
            string root = Find(p);
            weight[x] *= weight[p];
            parent[x] = root;
        }
        return parent[x];
    }

    public double[] CalcEquation(IList<IList<string>> equations, double[] values, IList<IList<string>> queries)
    {
        parent.Clear();
        weight.Clear();
        for (int i = 0; i < equations.Count; i++)
        {
            string a = equations[i][0], b = equations[i][1];
            foreach (var x in new[] { a, b })
            {
                if (!parent.ContainsKey(x))
                {
                    parent[x] = x;
                    weight[x] = 1.0;
                }
            }
            string ra = Find(a), rb = Find(b);
            if (ra != rb)
            {
                // a = v * b, a = weight[a] * ra, b = weight[b] * rb
                parent[ra] = rb;
                weight[ra] = values[i] * weight[b] / weight[a];
            }
        }

        var answer = new double[queries.Count];
        for (int i = 0; i < queries.Count; i++)
        {
            string c = queries[i][0], d = queries[i][1];
            if (!parent.ContainsKey(c) || !parent.ContainsKey(d) || Find(c) != Find(d)) answer[i] = -1.0;
            else answer[i] = weight[c] / weight[d];
        }
        return answer;
    }
}
