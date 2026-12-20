public class Solution
{
    public int ChalkReplacer(int[] chalk, int k)
    {
        long total = 0;
        foreach (int c in chalk) total += c; // may exceed int range
        long rest = k % total; // whole rounds change nothing
        for (int i = 0; i < chalk.Length; i++)
        {
            if (rest < chalk[i]) return i;
            rest -= chalk[i];
        }
        return 0; // unreachable: rest < total
    }
}
