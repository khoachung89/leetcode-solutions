public class Solution
{
    public int NumberOfSteps(int num)
    {
        if (num == 0) return 0;
        // Every bit costs one shift (halving); every 1 bit also costs one subtraction.
        // The top bit needs no shift after its subtraction, hence the -1.
        int bits = 0, ones = 0;
        for (int x = num; x > 0; x >>= 1)
        {
            bits++;
            ones += x & 1;
        }
        return bits + ones - 1;
    }
}
