public class Solution
{
    public int NextBeautifulNumber(int n)
    {
        // The answer is at most 1224444 (the smallest balanced 7-digit number),
        // so trying candidates one by one stays fast for n <= 10^6.
        int x = n + 1;
        var count = new int[10];
        while (!Balanced(x, count)) x++;
        return x;
    }

    private static bool Balanced(int x, int[] count)
    {
        Array.Clear(count, 0, count.Length);
        while (x > 0)
        {
            count[x % 10]++;
            x /= 10;
        }
        // every digit that appears must appear exactly as many times as its value
        for (int d = 0; d < 10; d++)
        {
            if (count[d] != 0 && count[d] != d) return false;
        }
        return true;
    }
}
