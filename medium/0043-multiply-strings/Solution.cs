using System.Text;

public class Solution
{
    public string Multiply(string num1, string num2)
    {
        if (num1 == "0" || num2 == "0") return "0";
        int m = num1.Length, n = num2.Length;
        var digits = new int[m + n]; // the product has at most m + n digits
        for (int i = m - 1; i >= 0; i--)
        {
            int a = num1[i] - '0';
            for (int j = n - 1; j >= 0; j--)
            {
                // num1[i] * num2[j] lands on positions i + j (carry) and i + j + 1 (ones).
                int total = a * (num2[j] - '0') + digits[i + j + 1];
                digits[i + j + 1] = total % 10;
                digits[i + j] += total / 10;
            }
        }
        var sb = new StringBuilder(m + n);
        for (int k = digits[0] == 0 ? 1 : 0; k < digits.Length; k++) sb.Append((char)('0' + digits[k]));
        return sb.ToString();
    }
}
