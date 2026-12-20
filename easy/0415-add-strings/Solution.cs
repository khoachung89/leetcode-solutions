using System.Text;

public class Solution
{
    public string AddStrings(string num1, string num2)
    {
        int i = num1.Length - 1, j = num2.Length - 1, carry = 0;
        var out_ = new StringBuilder();
        while (i >= 0 || j >= 0 || carry > 0)
        {
            int total = carry;
            if (i >= 0) total += num1[i--] - '0';
            if (j >= 0) total += num2[j--] - '0';
            out_.Append((char)('0' + total % 10));
            carry = total / 10;
        }
        var chars = out_.ToString().ToCharArray();
        Array.Reverse(chars);
        return new string(chars);
    }
}
