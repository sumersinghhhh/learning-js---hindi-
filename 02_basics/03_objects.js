//  singleton
// object.create

// object literals

const mySym = Symbol("key1")

const JsUser = {
    name : "sameer",
    "full name": "sameer yadav",
    [mySym]: "myKey1",     // square bracket use krna hi padega esse symbol ki tarah use krne k liye
    age: 19,
    location: "jaipur",
    email: "sameeer@google.com",
    isLoggedIn: false,
    lastLoginDays: ["monday", "saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])
// console.log(JsUser["full name"])
// console.log(typeof JsUser[mySym])

JsUser.email = "sameer@chatgpt.com"
// Object.freeze(JsUser)
JsUser.email = "sameer@microsoft.com"
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("hello JS User")
}

JsUser.greetingTwo = function(){
    console.log(`hello JS User, ${this.name}`)
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());

