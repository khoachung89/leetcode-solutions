using System.Text;

public class Solution
{
    public string AddSpaces(string s, int[] spaces)
    {
        var sb = new StringBuilder(s.Length + spaces.Length);
        int prev = 0;
        foreach (int idx in spaces) // spaces is strictly increasing
        {
            sb.Append(s, prev, idx - prev).Append(' ');
            prev = idx;
        }
        sb.Append(s, prev, s.Length - prev);
        return sb.ToString();
    }
}
