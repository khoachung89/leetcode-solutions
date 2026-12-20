public class Solution
{
    public int Calculate(string s)
    {
        long total = 0; // sum of finished terms
        long last = 0; // current term (a product/quotient chain), not yet added
        long num = 0;
        char op = '+'; // operator in front of num
        for (int i = 0; i < s.Length; i++)
        {
            char ch = s[i];
            bool isDigit = char.IsDigit(ch);
            if (isDigit) num = num * 10 + (ch - '0');
            if ((!isDigit && ch != ' ') || i == s.Length - 1)
            {
                switch (op)
                {
                    case '+': total += last; last = num; break;
                    case '-': total += last; last = -num; break;
                    case '*': last *= num; break;
                    default: last /= num; break; // C# division truncates toward zero
                }
                op = ch;
                num = 0;
            }
        }
        return (int)(total + last);
    }
}
