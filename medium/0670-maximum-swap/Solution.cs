public class Solution
{
    public int MaximumSwap(int num)
    {
        char[] digits = num.ToString().ToCharArray();
        var last = new int[10]; // last position of each digit
        Array.Fill(last, -1);
        for (int i = 0; i < digits.Length; i++) last[digits[i] - '0'] = i;
        for (int i = 0; i < digits.Length; i++)
        {
            // Find the largest digit bigger than digits[i] that appears later; take its last copy.
            for (int big = 9; big > digits[i] - '0'; big--)
            {
                int j = last[big];
                if (j > i)
                {
                    (digits[i], digits[j]) = (digits[j], digits[i]);
                    return int.Parse(new string(digits));
                }
            }
        }
        return num;
    }
}
