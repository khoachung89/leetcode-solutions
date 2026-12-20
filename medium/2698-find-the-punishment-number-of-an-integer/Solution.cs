public class Solution
{
    // Can the digits of num be cut into pieces that sum to target?
    private static bool CanSplit(int num, int target)
    {
        if (num == target) return true;
        if (target < 0 || num < target) return false;
        for (int p = 10; p <= num; p *= 10)
        {
            // Last piece = num % p, the rest = num / p.
            if (CanSplit(num / p, target - num % p)) return true;
        }
        return false;
    }

    public int PunishmentNumber(int n)
    {
        int total = 0;
        for (int i = 1; i <= n; i++)
            if (CanSplit(i * i, i)) total += i * i;
        return total;
    }
}
