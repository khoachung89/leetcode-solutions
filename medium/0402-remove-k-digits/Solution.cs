using System.Text;

public class Solution
{
    public string RemoveKdigits(string num, int k)
    {
        var stack = new StringBuilder();
        foreach (char ch in num)
        {
            while (k > 0 && stack.Length > 0 && stack[stack.Length - 1] > ch)
            {
                stack.Length--;
                k--;
            }
            stack.Append(ch);
        }
        stack.Length -= k;
        int i = 0;
        while (i < stack.Length && stack[i] == '0') i++;
        string result = stack.ToString(i, stack.Length - i);
        return result.Length == 0 ? "0" : result;
    }
}
