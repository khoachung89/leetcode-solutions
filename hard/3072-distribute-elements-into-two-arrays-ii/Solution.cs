public class Solution
{
    private sealed class Fenwick
    {
        private readonly int[] tree;
        public Fenwick(int n) { tree = new int[n + 1]; }
        public void Add(int i) { for (; i < tree.Length; i += i & -i) tree[i]++; }
        public int Prefix(int i)
        {
            int s = 0;
            for (; i > 0; i -= i & -i) s += tree[i];
            return s;
        }
    }

    public int[] ResultArray(int[] nums)
    {
        var sorted = nums.Distinct().OrderBy(v => v).ToArray();
        var rank = new Dictionary<int, int>();
        for (int i = 0; i < sorted.Length; i++) rank[sorted[i]] = i + 1;
        var t1 = new Fenwick(sorted.Length);
        var t2 = new Fenwick(sorted.Length);
        var arr1 = new List<int> { nums[0] };
        var arr2 = new List<int> { nums[1] };
        t1.Add(rank[nums[0]]);
        t2.Add(rank[nums[1]]);
        for (int i = 2; i < nums.Length; i++)
        {
            int x = nums[i], r = rank[x];
            int g1 = arr1.Count - t1.Prefix(r); // elements of arr1 greater than x
            int g2 = arr2.Count - t2.Prefix(r);
            if (g1 > g2 || (g1 == g2 && arr1.Count <= arr2.Count))
            {
                arr1.Add(x);
                t1.Add(r);
            }
            else
            {
                arr2.Add(x);
                t2.Add(r);
            }
        }
        arr1.AddRange(arr2);
        return arr1.ToArray();
    }
}
