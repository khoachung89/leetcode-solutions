class ThroneInheritance {
  /** @param {string} kingName */
  constructor(kingName) {
    this.king = kingName;
    this.children = new Map([[kingName, []]]); // each person's children, oldest first
    this.dead = new Set();
  }

  /** @param {string} parentName @param {string} childName */
  birth(parentName, childName) {
    if (!this.children.has(parentName)) this.children.set(parentName, []);
    this.children.get(parentName).push(childName);
    this.children.set(childName, []);
  }

  /** @param {string} name */
  death(name) {
    this.dead.add(name);
  }

  /** @return {string[]} */
  getInheritanceOrder() {
    // preorder walk of the family tree, skipping the dead
    const order = [];
    const stack = [this.king];
    while (stack.length) {
      const person = stack.pop();
      if (!this.dead.has(person)) order.push(person);
      const kids = this.children.get(person);
      for (let k = kids.length - 1; k >= 0; k--) stack.push(kids[k]); // oldest on top
    }
    return order;
  }
}

module.exports = { ThroneInheritance };
