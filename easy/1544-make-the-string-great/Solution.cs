using System.Text;

public class Solution
{
    public string MakeGood(string s)
    {
        var sb = new StringBuilder(); // used as a stack
        foreach (char ch in s)
        {
            // same letter, opposite case: their codes differ by exactly 32
            if (sb.Length > 0 && Math.Abs(sb[sb.Length - 1] - ch) == 32) sb.Length--;
            else sb.Append(ch);
        }
        return sb.ToString();
    }
}
