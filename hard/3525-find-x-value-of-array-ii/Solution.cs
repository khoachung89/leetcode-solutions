public class Solution
{
    public int[] ResultArray(int[] nums, int k, int[][] queries)
    {
        int n = nums.Length;
        int size = 1;
        while (size < n) size *= 2;
        // prod[node] = product % k of the segment; cnt[node * k + r] = prefixes with product % k == r
        var prod = new int[2 * size];
        Array.Fill(prod, 1 % k);
        var cnt = new int[2 * size * k];

        void SetLeaf(int i, int v)
        {
            int node = size + i;
            for (int r = 0; r < k; r++) cnt[node * k + r] = 0;
            prod[node] = v % k;
            cnt[node * k + v % k] = 1;
        }

        void Pull(int node)
        {
            int a = 2 * node, b = 2 * node + 1, pa = prod[a];
            prod[node] = pa * prod[b] % k;
            for (int r = 0; r < k; r++) cnt[node * k + r] = cnt[a * k + r];
            for (int r = 0; r < k; r++) cnt[node * k + pa * r % k] += cnt[b * k + r];
        }

        for (int i = 0; i < n; i++) SetLeaf(i, nums[i]);
        for (int node = size - 1; node >= 1; node--) Pull(node);

        var answers = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int index = queries[q][0], value = queries[q][1], start = queries[q][2], x = queries[q][3];
            SetLeaf(index, value);
            for (int node = (size + index) >> 1; node >= 1; node >>= 1) Pull(node);

            // collect the nodes covering [start, n - 1] in left-to-right order
            var leftParts = new List<int>();
            var rightParts = new List<int>();
            int lo = start + size, hi = n + size;
            while (lo < hi)
            {
                if ((lo & 1) == 1) leftParts.Add(lo++);
                if ((hi & 1) == 1) rightParts.Add(--hi);
                lo >>= 1;
                hi >>= 1;
            }
            rightParts.Reverse();
            leftParts.AddRange(rightParts);

            int accProd = 1 % k;
            var acc = new int[k];
            foreach (int node in leftParts)
            {
                for (int r = 0; r < k; r++) acc[accProd * r % k] += cnt[node * k + r];
                accProd = accProd * prod[node] % k;
            }
            answers[q] = acc[x];
        }
        return answers;
    }
}
