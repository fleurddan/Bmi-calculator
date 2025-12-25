// Body Mass Index (BMI) Calculator

alert("Welcome to the Body Mass Index (BMI) calculator.");

const weight = Number(prompt("Enter your weight in kilograms (e.g. 51.4):"));
const height = Number(prompt("Enter your height in meters (e.g. 1.85):"));

// Input validation
if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    document.body.innerText =
        "Invalid input. Please enter positive numeric values for weight and height.";
} else {
    const bmi = weight / (height ** 2);
    let result = "";

    if (bmi < 18.5) {
        result = "You are underweight.";
    } else if (bmi < 25) {
        result = "You have a normal weight.";
    } else if (bmi < 30) {
        result = "You are overweight.";
    } else if (bmi < 40) {
        result = "You are obese.";
    } else {
        result = "You are in the morbid obesity range.";
    }

    document.body.innerText = `
Your BMI value: ${bmi.toFixed(2)}
Result: ${result}
`;
}
