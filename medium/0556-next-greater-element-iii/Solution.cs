public class Solution
{
    public int NextGreaterElement(int n)
    {
        char[] d = n.ToString().ToCharArray();
        // 1. Rightmost position whose digit is smaller than the digit after it.
        int i = d.Length - 2;
        while (i >= 0 && d[i] >= d[i + 1]) i--;
        if (i < 0) return -1; // digits never increase from the right: n is already the largest
        // 2. Swap it with the smallest larger digit to its right (the rightmost one).
        int j = d.Length - 1;
        while (d[j] <= d[i]) j--;
        (d[i], d[j]) = (d[j], d[i]);
        // 3. The suffix is non-increasing; reverse it to make it as small as possible.
        Array.Reverse(d, i + 1, d.Length - i - 1);
        long result = long.Parse(new string(d)); // may exceed int, so parse as long
        return result <= int.MaxValue ? (int)result : -1;
    }
}
