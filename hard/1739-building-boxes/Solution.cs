public class Solution
{
    public int MinimumBoxes(int n)
    {
        // Largest full corner pyramid: k layers hold 1 + 3 + 6 + ... boxes.
        long k = 0, total = 0;
        while (total + (k + 1) * (k + 2) / 2 <= n)
        {
            k++;
            total += k * (k + 1) / 2;
        }
        long floor = k * (k + 1) / 2;
        long rest = n - total;
        // Each extra floor box j (j = 1, 2, ...) lets j more boxes stand in its diagonal column.
        long j = 0;
        while (rest > 0)
        {
            j++;
            floor++;
            rest -= j;
        }
        return (int)floor;
    }
}
