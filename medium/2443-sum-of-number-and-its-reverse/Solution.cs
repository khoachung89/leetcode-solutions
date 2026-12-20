public class Solution
{
    public bool SumOfNumberAndReverse(int num)
    {
        // A valid k satisfies k + reverse(k) = num; checking every k from
        // num / 2 up to num covers all of them (see solution.md).
        for (int k = num / 2; k <= num; k++)
        {
            int r = 0, x = k;
            while (x > 0)
            {
                r = r * 10 + x % 10;
                x /= 10;
            }
            if (k + r == num) return true;
        }
        return false;
    }
}
