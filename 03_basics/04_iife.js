// Immediately Invoked Function Expressions (IIFE)
// global scope k pollution ko hatane k liye used

(function chai(){
    // named iife
    console.log(`DB CONNECTED`)
})();        // ; use krna jaruri h nhi to next waala execute nhi hoga

//   ()() => first waala function likhne k liye h ad second waala call k liye

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
} ) ('sumer')
