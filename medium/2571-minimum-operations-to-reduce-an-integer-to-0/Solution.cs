public class Solution
{
    public int MinOperations(int n)
    {
        int ops = 0;
        while (n > 0)
        {
            if ((n & 1) == 1)
            {
                // a run of at least two ones is cheaper to clear by adding 1
                if ((n & 3) == 3) n += 1;
                else n -= 1;
                ops++;
            }
            n >>= 1;
        }
        return ops;
    }
}
