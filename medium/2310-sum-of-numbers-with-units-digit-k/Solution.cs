public class Solution
{
    public int MinimumNumbers(int num, int k)
    {
        if (num == 0) return 0; // the empty set sums to 0
        // with i numbers, their units digits add to i*k; the rest is free multiples of 10
        for (int i = 1; i <= 10; i++)
        {
            if (i * k > num) break;
            if ((num - i * k) % 10 == 0) return i;
        }
        return -1;
    }
}
