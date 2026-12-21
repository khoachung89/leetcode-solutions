public class Solution
{
    public long MaxAlternatingSum(int[] nums)
    {
        const long NEG = long.MinValue / 4;
        // aPlus / aMinus: best piece ending here with this element counted +/-, nothing deleted.
        // bPlus / bMinus: the same, with one element inside the piece deleted.
        long aPlus = NEG, aMinus = NEG, bPlus = NEG, bMinus = NEG;
        long prevAPlus = NEG, prevAMinus = NEG; // a-values two steps back
        long best = NEG;
        foreach (int x in nums)
        {
            long naPlus = Math.Max(x, aMinus + x);
            long naMinus = aPlus - x;
            long nbPlus = Math.Max(bMinus, prevAMinus) + x;
            long nbMinus = Math.Max(bPlus, prevAPlus) - x;
            prevAPlus = aPlus; prevAMinus = aMinus;
            aPlus = naPlus; aMinus = naMinus; bPlus = nbPlus; bMinus = nbMinus;
            best = Math.Max(best, Math.Max(Math.Max(aPlus, aMinus), Math.Max(bPlus, bMinus)));
        }
        return best;
    }
}
