export class ThroneInheritance {
  private king: string;
  private children = new Map<string, string[]>(); // each person's children, oldest first
  private dead = new Set<string>();

  constructor(kingName: string) {
    this.king = kingName;
    this.children.set(kingName, []);
  }

  birth(parentName: string, childName: string): void {
    if (!this.children.has(parentName)) this.children.set(parentName, []);
    this.children.get(parentName)!.push(childName);
    this.children.set(childName, []);
  }

  death(name: string): void {
    this.dead.add(name);
  }

  getInheritanceOrder(): string[] {
    // preorder walk of the family tree, skipping the dead
    const order: string[] = [];
    const stack: string[] = [this.king];
    while (stack.length) {
      const person = stack.pop()!;
      if (!this.dead.has(person)) order.push(person);
      const kids = this.children.get(person)!;
      for (let k = kids.length - 1; k >= 0; k--) stack.push(kids[k]); // oldest on top
    }
    return order;
  }
}
