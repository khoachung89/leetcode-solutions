public class Solution
{
    public int AlternateDigitSum(int n)
    {
        int total = 0, sign = 1;
        // read digits from the right; the leftmost one must end up positive
        while (n > 0)
        {
            total += sign * (n % 10);
            sign = -sign;
            n /= 10;
        }
        // after the loop, sign is the opposite of the leftmost digit's sign
        return sign == 1 ? -total : total;
    }
}
