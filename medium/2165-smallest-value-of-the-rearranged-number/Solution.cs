public class Solution
{
    public long SmallestNumber(long num)
    {
        if (num < 0)
        {
            // Negative: the largest magnitude gives the smallest value.
            char[] neg = (-num).ToString().ToCharArray();
            Array.Sort(neg);
            Array.Reverse(neg);
            return -long.Parse(new string(neg));
        }
        char[] digits = num.ToString().ToCharArray();
        Array.Sort(digits);
        // Move the first non-zero digit to the front (if any) to avoid a leading zero.
        for (int i = 0; i < digits.Length; i++)
        {
            if (digits[i] != '0')
            {
                (digits[0], digits[i]) = (digits[i], digits[0]);
                break;
            }
        }
        return long.Parse(new string(digits));
    }
}
