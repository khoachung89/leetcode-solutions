public class Solution
{
    public int MaxProduct(int n)
    {
        int best = 0, second = 0; // two largest digits seen so far
        while (n > 0)
        {
            int d = n % 10;
            n /= 10;
            if (d >= best) { second = best; best = d; }
            else if (d > second) second = d;
        }
        return best * second;
    }
}
