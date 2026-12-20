public class Solution
{
    public int CreateSortedArray(int[] instructions)
    {
        const long MOD = 1_000_000_007L;
        int size = instructions.Max();
        var tree = new int[size + 1]; // Fenwick tree over values 1..size

        void Add(int i)
        {
            for (; i <= size; i += i & -i) tree[i]++;
        }

        int Prefix(int i) // how many inserted values are <= i
        {
            int s = 0;
            for (; i > 0; i -= i & -i) s += tree[i];
            return s;
        }

        long cost = 0;
        for (int inserted = 0; inserted < instructions.Length; inserted++)
        {
            int x = instructions[inserted];
            int less = Prefix(x - 1);
            int greater = inserted - Prefix(x);
            cost = (cost + Math.Min(less, greater)) % MOD;
            Add(x);
        }
        return (int)cost;
    }
}
