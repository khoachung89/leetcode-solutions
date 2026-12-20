public class Solution
{
    public int FindNthDigit(int n)
    {
        long rest = n, length = 1, count = 9, start = 1;
        // Skip whole blocks of numbers with the same digit count.
        while (rest > length * count)
        {
            rest -= length * count;
            length++;
            count *= 10;
            start *= 10;
        }
        long number = start + (rest - 1) / length;
        return number.ToString()[(int)((rest - 1) % length)] - '0';
    }
}
