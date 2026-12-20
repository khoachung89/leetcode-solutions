public class Solution
{
    private string s = "";
    private int pos;
    private readonly List<Dictionary<string, int>> scopes = new List<Dictionary<string, int>>(); // innermost last

    public int Evaluate(string expression)
    {
        s = expression;
        pos = 0;
        scopes.Clear();
        return Parse();
    }

    private string ReadToken()
    {
        int start = pos;
        while (s[pos] != ' ' && s[pos] != ')') pos++;
        return s.Substring(start, pos - start);
    }

    private int Lookup(string name)
    {
        for (int i = scopes.Count - 1; i >= 0; i--)
            if (scopes[i].TryGetValue(name, out var v)) return v;
        throw new KeyNotFoundException(name);
    }

    private int Parse()
    {
        if (s[pos] != '(')
        {
            string token = ReadToken();
            if (token[0] == '-' || char.IsDigit(token[0])) return int.Parse(token);
            return Lookup(token);
        }
        pos++; // "("
        string op = ReadToken();
        pos++; // space after the keyword
        if (op == "add" || op == "mult")
        {
            int a = Parse();
            pos++; // space
            int b = Parse();
            pos++; // ")"
            return op == "add" ? a + b : a * b;
        }
        scopes.Add(new Dictionary<string, int>()); // let
        while (char.IsLower(s[pos]))
        {
            int start = pos;
            string name = ReadToken();
            if (s[pos] == ')')
            {
                pos = start; // a lone variable is the final expression
                break;
            }
            pos++; // space
            scopes[^1][name] = Parse();
            pos++; // space
        }
        int value = Parse();
        pos++; // ")"
        scopes.RemoveAt(scopes.Count - 1);
        return value;
    }
}
