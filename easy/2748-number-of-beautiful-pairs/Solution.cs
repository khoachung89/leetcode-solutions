public class Solution
{
    public int CountBeautifulPairs(int[] nums)
    {
        var first = new int[10]; // how many earlier numbers start with each digit
        int ans = 0;
        foreach (int num in nums)
        {
            int x = num, last = x % 10;
            for (int d = 1; d <= 9; d++)
            {
                if (first[d] > 0 && Gcd(d, last) == 1) ans += first[d];
            }
            while (x >= 10) x /= 10;
            first[x]++;
        }
        return ans;
    }

    private static int Gcd(int a, int b) => b == 0 ? a : Gcd(b, a % b);
}
