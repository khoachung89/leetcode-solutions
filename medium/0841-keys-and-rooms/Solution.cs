public class Solution
{
    public bool CanVisitAllRooms(IList<IList<int>> rooms)
    {
        var seen = new bool[rooms.Count];
        seen[0] = true;
        var stack = new Stack<int>();
        stack.Push(0);
        int count = 1;
        while (stack.Count > 0)
        {
            int room = stack.Pop();
            foreach (int key in rooms[room])
            {
                if (!seen[key])
                {
                    seen[key] = true;
                    count++;
                    stack.Push(key);
                }
            }
        }
        return count == rooms.Count;
    }
}
