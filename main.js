// create constractor problem in advanced

function User(name) {
  this.name = name;
  this.city = "Dar es salaam";

  if (name == "admin") {
    return { name: "Admin" };
  }
}

// const user1 = new User("Abdi");

//  Problem aries no return name in the code
//  Avoid to use return inside constructor

const user2 = new User("admin");
console.log(user2 instanceof User);

console.log(user2);
