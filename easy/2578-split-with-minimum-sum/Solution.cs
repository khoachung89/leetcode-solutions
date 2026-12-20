public class Solution
{
    public int SplitNum(int num)
    {
        char[] digits = num.ToString().ToCharArray();
        Array.Sort(digits);
        int a = 0, b = 0;
        for (int i = 0; i < digits.Length; i++)
        {
            if (i % 2 == 0) a = a * 10 + (digits[i] - '0');
            else b = b * 10 + (digits[i] - '0');
        }
        return a + b;
    }
}
