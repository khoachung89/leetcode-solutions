using System.Text;

public class Solution
{
    public string CountOfAtoms(string formula)
    {
        int n = formula.Length, i = 0;

        int ReadCount()
        {
            int start = i;
            while (i < n && char.IsDigit(formula[i])) i++;
            return i > start ? int.Parse(formula.Substring(start, i - start)) : 1;
        }

        void Add(Dictionary<string, int> map, string atom, int cnt)
        {
            map.TryGetValue(atom, out var old);
            map[atom] = old + cnt;
        }

        var stack = new Stack<Dictionary<string, int>>();
        stack.Push(new Dictionary<string, int>());
        while (i < n)
        {
            char ch = formula[i];
            if (ch == '(')
            {
                stack.Push(new Dictionary<string, int>());
                i++;
            }
            else if (ch == ')')
            {
                i++;
                int mult = ReadCount();
                var inner = stack.Pop();
                var top = stack.Peek();
                foreach (var (atom, cnt) in inner) Add(top, atom, cnt * mult);
            }
            else
            {
                int start = i++;
                while (i < n && char.IsLower(formula[i])) i++;
                string atom = formula.Substring(start, i - start);
                Add(stack.Peek(), atom, ReadCount());
            }
        }

        var counts = stack.Peek();
        var sb = new StringBuilder();
        foreach (var atom in counts.Keys.OrderBy(a => a, StringComparer.Ordinal))
        {
            sb.Append(atom);
            if (counts[atom] > 1) sb.Append(counts[atom]);
        }
        return sb.ToString();
    }
}
