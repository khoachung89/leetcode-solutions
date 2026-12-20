public class Solution
{
    public int RotatedDigits(int n)
    {
        // kind[x]: 0 = has a digit that cannot rotate, 1 = rotates to itself, 2 = good
        int[] digitKind = { 1, 1, 2, 0, 0, 2, 2, 0, 1, 2 };
        var kind = new int[n + 1];
        int count = 0;
        for (int x = 0; x <= n; x++)
        {
            if (x < 10) kind[x] = digitKind[x];
            else
            {
                int a = kind[x / 10], b = digitKind[x % 10];
                kind[x] = a == 0 || b == 0 ? 0 : Math.Max(a, b);
            }
            if (x > 0 && kind[x] == 2) count++;
        }
        return count;
    }
}
