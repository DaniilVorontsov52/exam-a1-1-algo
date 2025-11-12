function rankUpElo(level, isWin) {
	if (isWin == false) {
		return level - (level / 100) * 25;
	} else {
		return level + (level / 100) * 20;
	}
}

console.log(rankUpElo(10, false)); // 7.5
console.log(rankUpElo(5, true)); // 6
