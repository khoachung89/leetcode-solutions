public class ATM
{
    private static readonly int[] Notes = { 20, 50, 100, 200, 500 };
    private readonly long[] count = new long[5]; // deposits can add up past int range

    public ATM() { }

    public void Deposit(int[] banknotesCount)
    {
        for (int i = 0; i < 5; i++) count[i] += banknotesCount[i];
    }

    public int[] Withdraw(int amount)
    {
        var take = new int[5];
        long left = amount;
        // the machine always prefers larger notes; plan first, commit only if the plan is exact
        for (int i = 4; i >= 0; i--)
        {
            take[i] = (int)Math.Min(count[i], left / Notes[i]);
            left -= (long)take[i] * Notes[i];
        }
        if (left != 0) return new[] { -1 };
        for (int i = 0; i < 5; i++) count[i] -= take[i];
        return take;
    }
}
