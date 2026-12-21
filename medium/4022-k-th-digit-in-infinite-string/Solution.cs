public class Solution
{
    public int KthDigit(long k)
    {
        // Each block 10b..10b+9 holds numbers of one length, so the d-digit numbers form one
        // stretch; only their order inside each block changes.
        long d = 1, count = 9, first = 1;
        while (k > d * count)
        {
            k -= d * count;
            d++;
            count *= 10;
            first *= 10;
        }
        long pos = k - 1;
        long num = first + pos / d; // the number here if every block ran upwards
        long block = num / 10;
        if (block % 2 == 1) num = 10 * block + 9 - num % 10; // odd blocks run downwards
        return num.ToString()[(int)(pos % d)] - '0';
    }
}
