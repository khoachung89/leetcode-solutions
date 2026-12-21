public class Solution
{
    public bool HasSameDigits(string s)
    {
        var digits = s.Select(c => c - '0').ToArray();
        int len = digits.Length;
        while (len > 2)
        {
            for (int i = 0; i + 1 < len; i++) digits[i] = (digits[i] + digits[i + 1]) % 10;
            len--;
        }
        return digits[0] == digits[1];
    }
}
