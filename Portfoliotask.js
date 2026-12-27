/*CN5006 Week 3 Portfolio Task*/

const fullName = "Siyami Prabakaran";

const studentID = "U2761285";

const labGroup = "Group-12";

console.log("Student Name:", fullName);

console.log("Student ID:", studentID);

console.log("Lab Group:", labGroup);

/*Current Date and Time*/

const currentDateTime = new Date();

console.log("Current Date and Time:",
    currentDateTime.toLocaleString("en-GB"));

/*Arrow Function*/

const favouriteLanguage = () => {
    console.log("Favourite Language: JavaScript");
};

favouriteLanguage();

/*Verification Number*/

const lastFourDigits = studentID.slice(-4);

if (/^\d{4}$/.test(lastFourDigits)) {
    const verificationNumber = lastFourDigits
        .split("")
        .map(Number)
        .reduce((total, digit) => total + digit, 0);

    console.log("Verification Number:", verificationNumber);
} else {
    console.log("Please enter your real Student ID");
}