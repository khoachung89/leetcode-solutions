public class Solution
{
    public int SumOfTheDigitsOfHarshadNumber(int x)
    {
        int s = 0;
        for (int v = x; v > 0; v /= 10) s += v % 10;
        return x % s == 0 ? s : -1;
    }
}
