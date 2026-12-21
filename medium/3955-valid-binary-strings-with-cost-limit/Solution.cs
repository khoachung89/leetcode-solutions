using System.Text;

public class Solution
{
    public IList<string> GenerateValidStrings(int n, int k)
    {
        var result = new List<string>();
        var chars = new StringBuilder();
        void Build(int i, int cost, bool prevOne)
        {
            if (i == n) { result.Add(chars.ToString()); return; }
            chars.Append('0');
            Build(i + 1, cost, false);
            chars.Length--;
            if (!prevOne && cost + i <= k)
            {
                chars.Append('1');
                Build(i + 1, cost + i, true);
                chars.Length--;
            }
        }
        Build(0, 0, false);
        return result;
    }
}
