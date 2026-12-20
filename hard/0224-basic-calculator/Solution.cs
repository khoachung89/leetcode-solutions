public class Solution
{
    public int Calculate(string s)
    {
        long result = 0; // value of the current parenthesis level so far
        long sign = 1; // sign in front of the number being read
        long num = 0;
        var stack = new Stack<long>(); // saved (result, sign) of outer levels
        foreach (char ch in s)
        {
            if (char.IsDigit(ch))
            {
                num = num * 10 + (ch - '0');
            }
            else if (ch == '+' || ch == '-')
            {
                result += sign * num;
                num = 0;
                sign = ch == '+' ? 1 : -1;
            }
            else if (ch == '(')
            {
                stack.Push(result);
                stack.Push(sign);
                result = 0;
                sign = 1;
            }
            else if (ch == ')')
            {
                result += sign * num;
                num = 0;
                result *= stack.Pop(); // sign in front of the parenthesis
                result += stack.Pop(); // outer level's value before it
            }
            // spaces are skipped
        }
        return (int)(result + sign * num);
    }
}
