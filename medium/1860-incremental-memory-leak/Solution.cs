public class Solution
{
    public int[] MemLeak(int memory1, int memory2)
    {
        int i = 1;
        while (true)
        {
            if (memory1 >= memory2) // ties go to the first stick
            {
                if (memory1 < i) break;
                memory1 -= i;
            }
            else
            {
                if (memory2 < i) break;
                memory2 -= i;
            }
            i++;
        }
        return new[] { i, memory1, memory2 };
    }
}
