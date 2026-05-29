let inventory = [
  { item: "orange", quantity: 6 },
  { item: "Banana", quantity: 5 },
  { item: "Cherry", quantity: 12 }
];

// Find an item
let cherry = inventory.find((fruit) => fruit.item === "Cherry");
console.log(cherry); // Output: { item: "Cherry", quantity: 12 }

// Filter items with quantity greater than 5
let abundantItems = inventory.filter((fruit) => fruit.quantity > 5);
console.log(abundantItems); // Output: [{ item: "Apple", quantity: 10 }, { item: "Cherry", quantity: 12 }]
