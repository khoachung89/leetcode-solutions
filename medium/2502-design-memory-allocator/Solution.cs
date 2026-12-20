public class Allocator
{
    // mem[i] = id of the block that owns unit i, 0 when free
    private readonly int[] mem;

    public Allocator(int n)
    {
        mem = new int[n];
    }

    public int Allocate(int size, int mID)
    {
        int run = 0;
        for (int i = 0; i < mem.Length; i++)
        {
            run = mem[i] == 0 ? run + 1 : 0;
            if (run == size)
            {
                int start = i - size + 1;
                for (int j = start; j <= i; j++) mem[j] = mID;
                return start;
            }
        }
        return -1;
    }

    public int FreeMemory(int mID)
    {
        int freed = 0;
        for (int i = 0; i < mem.Length; i++)
        {
            if (mem[i] == mID)
            {
                mem[i] = 0;
                freed++;
            }
        }
        return freed;
    }
}
