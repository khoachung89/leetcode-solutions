public class Solution
{
    public int CountTriplets(int[] nums)
    {
        const int Bits = 16;
        const int Size = 1 << Bits;
        const int Full = Size - 1;

        // pair[m] = number of ordered pairs (i, j) with nums[i] & nums[j] == m.
        var pair = new int[Size];
        foreach (int a in nums)
            foreach (int b in nums)
                pair[a & b]++;

        // sub[s] = number of k with nums[k] a submask of s (sum over subsets, one bit at a time).
        var sub = new int[Size];
        foreach (int x in nums) sub[x]++;
        for (int bit = 0; bit < Bits; bit++)
        {
            int step = 1 << bit;
            for (int mask = 0; mask < Size; mask++)
            {
                if ((mask & step) != 0) sub[mask] += sub[mask ^ step];
            }
        }

        // nums[k] & m == 0  <=>  nums[k] is a submask of the complement of m.
        int total = 0;
        for (int m = 0; m < Size; m++)
        {
            if (pair[m] != 0) total += pair[m] * sub[Full ^ m];
        }
        return total;
    }
}
