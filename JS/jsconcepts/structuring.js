

// destructuring ::

const user = {
  name: 'sakibnisatalok',
  age: 55,
  city : 'dumbland'
}

const { city, name } = user;
console.log(city, name);

const arr = ['apple', 'banana', 'pineapple']

const [firstFruit, thirdFruit] = arr;
console.log(firstFruit, thirdFruit);


// spread operator ::

const player = {
  power: 'thunder',
  hp: 100,
  passiveSkill: 'area splash'
};

const mainPlayer = { ...player, name: 'guest4455' }

console.log(mainPlayer);


const arrr = ['player1', 'player2', 'NPC', 'mainplayer'];

const allPlayers = [...arrr, 'guest', 'submainplayer'];
console.log(allPlayers);


// rest operator ::

const sum = (...numbers) => {
  let total = 0;
  numbers.forEach((number) => (total += number));
  return total;
}

console.log(sum(1, 4))
console.log(sum(1, 4,4,4))
console.log(sum(1, 4, 1))





