function gradeMe(grade) {
	if (grade > 0.66) {
		return "A2";
	} else if (grade > 0.33) return "A1";
	else if (grade > 0.2) return "EC";
	else return "NA";
}

console.log(gradeMe(0.2)); // "NA:
console.log(gradeMe(0.75)); // "A2"
console.log(gradeMe(0.66)); // "A1"
console.log(gradeMe(0.33)); // "EC"
