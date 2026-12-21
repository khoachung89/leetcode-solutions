public class Solution
{
    public long RemoveZeros(long n)
    {
        long result = 0, place = 1;
        while (n > 0)
        {
            long d = n % 10;
            n /= 10;
            if (d != 0)
            {
                result += d * place;
                place *= 10;
            }
        }
        return result;
    }
}
