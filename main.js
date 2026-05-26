import Tree from "./binary.js";

function randomArray() {
  return Array.from({ length: 15 }, () => Math.floor(Math.random() * 100));
}

let tree = new Tree(randomArray());

console.log("Is balanced:", tree.isBalanced());

console.log("Level order:");
tree.levelOrderForEach((val) => console.log(val));

console.log("Pre order:");
tree.preOrderForEach((val) => console.log(val));

console.log("Post order:");
tree.postOrderForEach((val) => console.log(val));

console.log("In order:");
tree.inOrderForEach((val) => console.log(val));

tree.insert(150);
tree.insert(200);
tree.insert(175);
tree.insert(300);

console.log("Is balanced after insertions:", tree.isBalanced());

tree = tree.rebalance();

console.log("Is balanced after rebalance:", tree.isBalanced());

console.log("Level order:");
tree.levelOrderForEach((val) => console.log(val));

console.log("Pre order:");
tree.preOrderForEach((val) => console.log(val));

console.log("Post order:");
tree.postOrderForEach((val) => console.log(val));

console.log("In order:");
tree.inOrderForEach((val) => console.log(val));
