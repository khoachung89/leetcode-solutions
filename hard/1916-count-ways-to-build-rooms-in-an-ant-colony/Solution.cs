public class Solution
{
    private const long Mod = 1_000_000_007;

    public int WaysToBuildRooms(int[] prevRoom)
    {
        int n = prevRoom.Length;
        var children = new List<int>[n];
        for (int i = 0; i < n; i++) children[i] = new List<int>();
        for (int room = 1; room < n; room++) children[prevRoom[room]].Add(room);
        var order = new List<int>(n) { 0 }; // BFS order: parents before children
        for (int i = 0; i < order.Count; i++) order.AddRange(children[order[i]]);
        var size = new int[n];
        Array.Fill(size, 1);
        for (int i = n - 1; i > 0; i--) size[prevRoom[order[i]]] += size[order[i]];
        var inv = new long[n + 1];
        inv[1] = 1;
        for (int i = 2; i <= n; i++) inv[i] = (Mod - (Mod / i) * inv[Mod % i] % Mod) % Mod;
        long answer = 1;
        for (int i = 2; i <= n; i++) answer = answer * i % Mod;
        for (int i = 0; i < n; i++) answer = answer * inv[size[i]] % Mod;
        return (int)answer;
    }
}
