public class Solution
{
    public int[] PrisonAfterNDays(int[] cells, int n)
    {
        // Pack the 8 cells into one byte: bit i is cell i.
        int state = 0;
        for (int i = 0; i < 8; i++) state |= cells[i] << i;
        var seen = new Dictionary<int, int>(); // state -> days still left when we first saw it
        bool skipped = false;
        while (n > 0)
        {
            if (!skipped && seen.TryGetValue(state, out int firstLeft))
            {
                n %= firstLeft - n; // jump over whole cycles
                skipped = true;
                if (n == 0) break;
            }
            seen[state] = n;
            // Cell i becomes 1 when cells i-1 and i+1 are equal; the two ends become 0.
            state = ~((state << 1) ^ (state >> 1)) & 0x7E;
            n--;
        }
        var result = new int[8];
        for (int i = 0; i < 8; i++) result[i] = (state >> i) & 1;
        return result;
    }
}
