public class Solution
{
    public int MinMaxWaitingTime(int[] demand, int[] fuel)
    {
        // State when car i becomes allowed: (fuel left in 0, fuel left in 1,
        // time until dispenser 0 is free, time until dispenser 1 is free), all relative
        // to the moment car i is allowed. Value: smallest max wait so far.
        // Waiting offsets never exceed max(demand) <= 20, so the state space is small.
        static int Enc(int f0, int f1, int a0, int a1) => ((f0 * 51 + f1) * 21 + a0) * 21 + a1;
        var states = new Dictionary<int, int> { [Enc(fuel[0], fuel[1], 0, 0)] = 0 };
        int served = 0;
        foreach (int d in demand)
        {
            var nxt = new Dictionary<int, int>();
            void Relax(int key, int val)
            {
                if (!nxt.TryGetValue(key, out int cur) || val < cur) nxt[key] = val;
            }
            foreach (var kv in states)
            {
                int key = kv.Key, w = kv.Value;
                int a1 = key % 21, a0 = key / 21 % 21, f1 = key / 441 % 51, f0 = key / (441 * 51);
                if (f0 >= d) Relax(Enc(f0 - d, f1, d, Math.Max(0, a1 - a0)), Math.Max(w, a0));
                if (f1 >= d) Relax(Enc(f0, f1 - d, Math.Max(0, a0 - a1), d), Math.Max(w, a1));
            }
            if (nxt.Count == 0) break; // no choice can serve this car: every path stops here
            states = nxt;
            served++;
        }
        if (served == 0) return -1;
        return states.Values.Min();
    }
}
