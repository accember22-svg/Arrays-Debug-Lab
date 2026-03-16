//Task 1
let pets = ["dog", "cat", "fish"];

alert("dog", "cat", "fish");
let hamster = prompt("Add a hamster");
pets.push(hamster);
alert("Adding pet: " + pets);
let removed = pets.pop();
alert("hamster removed");
pets.push(hamster);
alert("Updating! Here is new playlist: " + pets);

//Task 2
let foods = ["pizza", "tacos", "salad"];


let item = prompt("Type a food to search:");

if (foods.includes(item)) {
  alert(itm + "Found!");
} else {
  alert("Not found.");
}
 //Task 3

let games = ["Mario", "Zelda", "Halo", "Minecraft"];

let removeName = prompt("Type a game to remove:");
if(games.includes (removeName)) {
    alert(removeName + "Game removed");
} else {
    alert(removeName + "This game does not exist in current selection");
}
games.push(removeName);
alert("Updating!: " + games);





