public class Solution
{
    public IList<string> FindAllRecipes(string[] recipes, IList<IList<string>> ingredients, string[] supplies)
    {
        // edge ingredient -> recipe; a recipe is ready when all its ingredients are
        var need = new Dictionary<string, int>();
        var users = new Dictionary<string, List<string>>();
        for (int i = 0; i < recipes.Length; i++)
        {
            need[recipes[i]] = ingredients[i].Count;
            foreach (var ing in ingredients[i])
            {
                if (!users.TryGetValue(ing, out var list)) users[ing] = list = new List<string>();
                list.Add(recipes[i]);
            }
        }
        // Kahn's algorithm, starting from what we already have
        var queue = new Queue<string>(supplies);
        var made = new List<string>();
        while (queue.Count > 0)
        {
            var item = queue.Dequeue();
            if (!users.TryGetValue(item, out var rs)) continue;
            foreach (var r in rs)
            {
                if (--need[r] == 0)
                {
                    made.Add(r);
                    queue.Enqueue(r);
                }
            }
        }
        return made;
    }
}
