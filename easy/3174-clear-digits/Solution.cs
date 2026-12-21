using System.Text;

public class Solution
{
    public string ClearDigits(string s)
    {
        var stack = new StringBuilder(); // used as a stack of letters
        foreach (char ch in s)
        {
            if (char.IsDigit(ch)) stack.Length--; // the digit cancels the closest letter to its left
            else stack.Append(ch);
        }
        return stack.ToString();
    }
}
