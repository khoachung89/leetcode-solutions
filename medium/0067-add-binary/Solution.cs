using System.Text;

public class Solution
{
    public string AddBinary(string a, string b)
    {
        int i = a.Length - 1, j = b.Length - 1, carry = 0;
        var sb = new StringBuilder();
        while (i >= 0 || j >= 0 || carry > 0)
        {
            int total = carry;
            if (i >= 0) total += a[i--] - '0';
            if (j >= 0) total += b[j--] - '0';
            sb.Append((total & 1) == 1 ? '1' : '0'); // bit for this column
            carry = total >> 1; // 2 or 3 carries one
        }
        var chars = sb.ToString().ToCharArray();
        Array.Reverse(chars);
        return new string(chars);
    }
}
