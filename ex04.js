function dateToSeconds(days, hours, minutes, seconds) {
	return ((days * 24 + hours) * 60 + minutes) * 60 + seconds;
}

console.log(dateToSeconds(0, 1, 3, 2)); // 3782
console.log(dateToSeconds(1, 68, 2, 87)); // 331407