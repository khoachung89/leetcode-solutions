public class Solution
{
    public int GetLeastFrequentDigit(int n)
    {
        var freq = new int[10];
        while (n > 0)
        {
            freq[n % 10]++;
            n /= 10;
        }
        int best = -1;
        for (int d = 0; d < 10; d++)
        {
            // ascending order, so ties keep the smaller digit
            if (freq[d] > 0 && (best == -1 || freq[d] < freq[best])) best = d;
        }
        return best;
    }
}
