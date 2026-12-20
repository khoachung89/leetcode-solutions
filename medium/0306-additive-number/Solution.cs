using System.Text;

public class Solution
{
    public bool IsAdditive(string num)
    {
        int n = num.Length;
        // The first two numbers fix the whole sequence, so try every pair of lengths.
        for (int i = 1; i < n; i++)
        {
            if (i > 1 && num[0] == '0') break; // first number would have a leading zero
            for (int j = 1; i + j < n; j++)
            {
                if (j > 1 && num[i] == '0') break; // second number would have a leading zero
                if (Follows(num, num.Substring(0, i), num.Substring(i, j), i + j)) return true;
            }
        }
        return false;
    }

    // Does the rest of num, from start, continue the sequence a, b, ...?
    private static bool Follows(string num, string a, string b, int start)
    {
        while (start < num.Length)
        {
            string c = Add(a, b);
            if (start + c.Length > num.Length || string.CompareOrdinal(num, start, c, 0, c.Length) != 0) return false;
            start += c.Length;
            a = b;
            b = c;
        }
        return true;
    }

    // Add two non-negative decimal strings (no overflow at any length).
    private static string Add(string a, string b)
    {
        int i = a.Length - 1, j = b.Length - 1, carry = 0;
        var outDigits = new StringBuilder();
        while (i >= 0 || j >= 0 || carry > 0)
        {
            int d = carry;
            if (i >= 0) d += a[i--] - '0';
            if (j >= 0) d += b[j--] - '0';
            outDigits.Append((char)('0' + d % 10));
            carry = d / 10;
        }
        var chars = outDigits.ToString().ToCharArray();
        Array.Reverse(chars);
        return new string(chars);
    }
}
