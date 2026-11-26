// TODO: Create a function called 'multiply' that will take in 3 parameter and multiply all 3 numbers together. Note: The argument passed must NOT be the same number. 
function multiply(a,b,c){
  return (a*b*c)
}
console.log(multiply(1,2,3));
// TODO: Create a function expression called 'convertToSeconds' that takes in a number of minutes as an argument and returns the amount in seconds. ***Donotuse a console.log() inside of the function***
function convertToSeconds(min){
  return(`${min*60}  Seconds`)
}
console.log(convertToSeconds(1));

// TODO: Create a function called fahrenheitToCelsius that takes the temperature as an parameter and returns the equivalent temperature in Celsius. ***Do not use a console.log() inside of the function***
function fahrenheitToCelsius(ftemp) {
  return((ftemp -32)*5/9)
}
console.log(fahrenheitToCelsius(88));
// TODO: Create a function that takes a string as a parameter and returns the reverse of the string. ***Do not use a console.log() inside of the function ***
function reversed(name){ 
return(name.split("").reverse().join(""));
}
console.log(reversed("Raees"));
// TODO: Create a function that takes in a string and returns the number of Vowels in the sentence. E.g. countVowels('Javascript') //output =3 ***Do not useaconsole.log() inside of the function***
function countVowels(string){
   i = 0;
  const vowel = "aeiou";
for (const letter of string){i += vowel.includes(letter) ? 1 : 0;}
return(i)
}
console.log(countVowels("Raees"));
// TODO: Create a "isPrime" function that takes a number as a parameter and returns true if the number is prime, and false otherwise. Make sure to test your code with 4 numbers
function isPrime(number){
return((number > 1 && number % 2 != 0) ? "Is a prime":"is not prime");
}
console.log(isPrime(77));
