function calculateAge(){
    const today = new Date();
    const birthdateInput = document.getElementById("birthdate").value;
    const birthdateParts = birthdateInput.split("-");
    const birthDay = birthdateParts[0];
    const birthMonth = birthdateParts[1] - 1; 
    const birthYear = birthdateParts[2];
    const birthdate = new Date(birthYear, birthMonth, birthDay);

    const isValidDate = (date) =>{
        return(
            Object.prototype.toString.call(date) === "[object Date]" &&!isNaN(date)
        );
    }
    if (!isValidDate(birthdate)) {
        alert("Invalid Date Format: please Enter valid date in the format DD-MM-YYYY format.");
    return;
    }
    const ageInMilliseconds = today - birthdate;
    const ageInSeconds = Math.floor(ageInMilliseconds / 1000);
    const ageInMinutes = Math.floor(ageInSeconds / 60);
    const ageInHours = Math.floor(ageInMinutes / 60);
    const ageInDays = Math.floor(ageInHours / 24);
    const ageInWeeks = Math.floor(ageInDays / 7);
    const ageInMonths = Math.floor(ageInDays / 30.44);
    const ageInYears = Math.floor(ageInDays / 365.25);

    const resultContainer = document.getElementById("resultContainer");
    const result = document.getElementById("result");
    result.innerHTML = `
        <div class="result-item">
            <h3>Age:</h3>
            <p>${ageInYears} years ${ageInMonths % 12} months ${ageInDays % 7} days</p>
        </div>
        <div class="result-item">
            <h3>Age in Months:</h3>
            <p>${ageInMonths}</p>
        </div>    
        <div class="result-item">
            <h3>Age in Weeks:</h3>
            <p>${ageInWeeks}</p>
        </div>    
        <div class="result-item">
            <h3>Age in Days:</h3>
            <p>${ageInDays}</p>
        </div>    
        <div class="result-item">
            <h3>Age in Hours:</h3>
            <p>${ageInHours}</p>
        </div>    
        <div class="result-item">
            <h3>Age in Minutes:</h3>
            <p>${ageInMinutes}</p>
        </div>    
        <div class="result-item">
            <h3>Age in Seconds:</h3>
            <p>${ageInSeconds}</p>
        </div>    
            `;
    resultContainer.style.display = "block";
           
}
const ageCalculatorForm = document.getElementById("ageCalculator");
ageCalculatorForm.addEventListener("submit", (event) => {
    event.preventDefault();
    calculateAge();});