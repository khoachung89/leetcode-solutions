public class Solution
{
    private static readonly Dictionary<string, int> Order = new()
    {
        ["electronics"] = 0, ["grocery"] = 1, ["pharmacy"] = 2, ["restaurant"] = 3,
    };

    private static bool GoodCode(string c)
    {
        if (c.Length == 0) return false;
        foreach (char ch in c)
        {
            bool ok = (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9') || ch == '_';
            if (!ok) return false;
        }
        return true;
    }

    public IList<string> ValidateCoupons(string[] code, string[] businessLine, bool[] isActive)
    {
        var valid = new List<(int line, string code)>();
        for (int i = 0; i < code.Length; i++)
        {
            if (isActive[i] && Order.TryGetValue(businessLine[i], out int rank) && GoodCode(code[i]))
                valid.Add((rank, code[i]));
        }
        valid.Sort((a, b) => a.line != b.line ? a.line.CompareTo(b.line) : string.CompareOrdinal(a.code, b.code));
        return valid.Select(v => v.code).ToList();
    }
}
