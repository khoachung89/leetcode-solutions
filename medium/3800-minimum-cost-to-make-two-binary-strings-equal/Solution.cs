public class Solution
{
    public long MinimumCost(string s, string t, int flipCost, int swapCost, int crossCost)
    {
        long a = 0; // s has 0 and t has 1
        long b = 0; // s has 1 and t has 0
        for (int i = 0; i < s.Length; i++)
        {
            if (s[i] != t[i])
            {
                if (s[i] == '0') a++;
                else b++;
            }
        }
        long mixed = Math.Min(a, b); // one swap inside s fixes an a-b pair
        long rest = Math.Abs(a - b); // same-type mismatches: cross one, then swap
        return mixed * Math.Min(2L * flipCost, swapCost)
             + (rest / 2) * Math.Min(2L * flipCost, (long)swapCost + crossCost)
             + (rest % 2) * flipCost;
    }
}
