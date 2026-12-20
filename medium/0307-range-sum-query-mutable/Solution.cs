// Fenwick tree (binary indexed tree) over the array, 1-based inside.
public class NumArray
{
    private readonly int n;
    private readonly int[] nums;
    private readonly int[] tree;

    public NumArray(int[] nums)
    {
        n = nums.Length;
        this.nums = (int[])nums.Clone();
        tree = new int[n + 1];
        for (int i = 0; i < n; i++)
        {
            // O(n) build: push each node into its parent
            int j = i + 1;
            tree[j] += nums[i];
            int parent = j + (j & -j);
            if (parent <= n) tree[parent] += tree[j];
        }
    }

    // Sum of the first i elements.
    private int Prefix(int i)
    {
        int total = 0;
        for (; i > 0; i -= i & -i) total += tree[i];
        return total;
    }

    public void Update(int index, int val)
    {
        int delta = val - nums[index];
        nums[index] = val;
        for (int i = index + 1; i <= n; i += i & -i) tree[i] += delta;
    }

    public int SumRange(int left, int right) => Prefix(right + 1) - Prefix(left);
}
