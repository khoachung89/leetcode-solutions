public class Solution
{
    // A polynomial maps a term key (sorted variable names joined by "*", "" for the
    // constant) to its coefficient.
    private List<string> tokens = new();
    private int pos;
    private Dictionary<string, long> known = new();

    private static string[] Vars(string key) => key.Length == 0 ? Array.Empty<string>() : key.Split('*');

    private static Dictionary<string, long> Add(Dictionary<string, long> p, Dictionary<string, long> q, int sign)
    {
        var res = new Dictionary<string, long>(p);
        foreach (var (term, coef) in q)
            res[term] = res.GetValueOrDefault(term) + sign * coef;
        return res;
    }

    private static Dictionary<string, long> Mul(Dictionary<string, long> p, Dictionary<string, long> q)
    {
        var res = new Dictionary<string, long>();
        foreach (var (t1, c1) in p)
        {
            foreach (var (t2, c2) in q)
            {
                var names = Vars(t1).Concat(Vars(t2)).ToArray();
                Array.Sort(names, string.CompareOrdinal);
                var term = string.Join("*", names);
                res[term] = res.GetValueOrDefault(term) + c1 * c2;
            }
        }
        return res;
    }

    public IList<string> BasicCalculatorIV(string expression, string[] evalvars, int[] evalints)
    {
        known = new Dictionary<string, long>();
        for (int k = 0; k < evalvars.Length; k++) known[evalvars[k]] = evalints[k];
        tokens = new List<string>();
        for (int i = 0; i < expression.Length;)
        {
            char ch = expression[i];
            if (char.IsLetterOrDigit(ch))
            {
                int j = i;
                while (j < expression.Length && char.IsLetterOrDigit(expression[j])) j++;
                tokens.Add(expression.Substring(i, j - i));
                i = j;
            }
            else
            {
                if (ch != ' ') tokens.Add(ch.ToString());
                i++;
            }
        }
        pos = 0;
        var poly = Expr();
        // Higher degree first; equal degree in lexicographic order of the variable lists
        // (comparing the joined keys gives the same order, since '*' sorts before letters).
        var terms = poly.Keys.Where(t => poly[t] != 0).ToList();
        terms.Sort((a, b) =>
        {
            int byDegree = Vars(b).Length.CompareTo(Vars(a).Length);
            return byDegree != 0 ? byDegree : string.CompareOrdinal(a, b);
        });
        return terms.Select(t => t.Length == 0 ? poly[t].ToString() : poly[t] + "*" + t).ToList();
    }

    private Dictionary<string, long> Factor()
    {
        var tok = tokens[pos++];
        if (tok == "(")
        {
            var p = Expr();
            pos++; // skip ")"
            return p;
        }
        if (char.IsDigit(tok[0])) return new Dictionary<string, long> { [""] = long.Parse(tok) };
        if (known.TryGetValue(tok, out long v)) return new Dictionary<string, long> { [""] = v };
        return new Dictionary<string, long> { [tok] = 1 };
    }

    private Dictionary<string, long> Term()
    {
        var p = Factor();
        while (pos < tokens.Count && tokens[pos] == "*")
        {
            pos++;
            p = Mul(p, Factor());
        }
        return p;
    }

    private Dictionary<string, long> Expr()
    {
        var p = Term();
        while (pos < tokens.Count && (tokens[pos] == "+" || tokens[pos] == "-"))
        {
            int sign = tokens[pos++] == "+" ? 1 : -1;
            p = Add(p, Term(), sign);
        }
        return p;
    }
}
