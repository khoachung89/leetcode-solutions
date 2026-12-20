public class Solution
{
    public int FindCircleNum(int[][] isConnected)
    {
        int n = isConnected.Length;
        var parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;

        int Find(int x)
        {
            while (parent[x] != x)
            {
                parent[x] = parent[parent[x]]; // path halving
                x = parent[x];
            }
            return x;
        }

        int provinces = n;
        for (int i = 0; i < n; i++)
        {
            for (int j = i + 1; j < n; j++) // the matrix is symmetric: upper half is enough
            {
                if (isConnected[i][j] == 1)
                {
                    int a = Find(i), b = Find(j);
                    if (a != b)
                    {
                        parent[a] = b;
                        provinces--; // every successful union merges two groups
                    }
                }
            }
        }
        return provinces;
    }
}
