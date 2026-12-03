const user = {
    username: "sameer",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        // console.log(this);       //give current info
    } 
}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);

// function chai(){
//     let username = "sameer"
//     console.log(this.username);     // undefined   // just work in objects not in functions like this
// }

// chai()

// const chai = function () {
//     let username = "sameer"
//     console.log(this.username);
// }

// const chai = () => {              // arrow function
//     let username = "sameer"
//     console.log(this);           // {}
// }

// chai()

//  const addTwo = (num1, num2) => {
//     return num1 + num2
//  }

//  const addTwo = (num1, num2) =>  num1 + num2   //implicit return
// const addTwo = (num1, num2) =>  (num1 + num2 )    //{} esme return likhna hi padega , () esme na likhe to bhi chalega

const addTwo = (num1, num2) => ({username: "sameer"})
 console.log(addTwo(3, 4))