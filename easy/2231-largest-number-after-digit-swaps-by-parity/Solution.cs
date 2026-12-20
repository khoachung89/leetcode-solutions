public class Solution
{
    public int LargestInteger(int num)
    {
        var digits = num.ToString().Select(c => c - '0').ToList();
        // Digits of one parity can be freely rearranged among that parity's positions,
        // so give each parity its own digits in descending order.
        var evens = digits.Where(d => d % 2 == 0).OrderByDescending(d => d).ToList();
        var odds = digits.Where(d => d % 2 == 1).OrderByDescending(d => d).ToList();
        int ei = 0, oi = 0, result = 0;
        foreach (int d in digits)
        {
            int v = d % 2 == 0 ? evens[ei++] : odds[oi++];
            result = result * 10 + v;
        }
        return result;
    }
}
