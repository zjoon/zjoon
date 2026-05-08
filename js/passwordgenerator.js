class PasswordGenerator {

    constructor(length) {
        this.length = length;
    }

    _getRandomCharacter(characterset) {
        let randomIndex = Math.floor(Math.random() * characterset.length);
        return characterset[randomIndex];  // 🔧 Fix: brackets
    }

    _shuffleString(str) {
        let arr = str.split('');
        for (let i = arr.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));  // 🔧 Fix: random()
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr.join('');
    }

    generate() {
        let lower = "abcdefghijklmnopqrstuvwxyz";
        let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        let special = "!@#$%&*?";
        let digits = "0123456789";

        let ranlower = this._getRandomCharacter(lower);
        let ranupper = this._getRandomCharacter(upper);
        let ranspecial = this._getRandomCharacter(special);  // 🔧 Fix: special
        let rannum = this._getRandomCharacter(digits);

        let allgranted = [ranlower, ranupper, ranspecial, rannum];

        let allchars = lower + upper + special + digits;
        let remaininglength = this.length - allgranted.length;  // 🔧 Fix: remaining

        for (let index = 0; index < remaininglength; index++) {  // 🔧 Fix: .length hataya
            allgranted.push(this._getRandomCharacter(allchars));
        }

        let temppassword = allgranted.join('');
        let finalpassword = this._shuffleString(temppassword);
        return finalpassword;
    }
}

let userInput = prompt("Enter password length (minimum 4):");

if (userInput === null) {
    alert("You cancelled!");
}
else if (userInput === "") {
    alert("Please enter something!");
}
else if (isNaN(userInput)) {
    alert("Please enter a number, not letters!");
}
else {
    let length = Number(userInput);  // 🔧 Fix: length yahan declare kiya

    if (length < 4) {
        alert("Password length must be 4 or more. You entered: " + length);
    }
    else {
        let passwordgen = new PasswordGenerator(length);  // 🔧 Fix: new keyword
        let mypassword = passwordgen.generate();
        console.log("Your password is: " + mypassword);  // 🔧 Fix: variable name
        alert("Your password is: " + mypassword);
    }
}