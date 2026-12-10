function showTabSection(idx) {
	const buttons = document.querySelectorAll('.tab-buttons button');
	const tabs = document.querySelectorAll('.tab-content');
	buttons.forEach((btn, i) => {
		if (i === idx) btn.classList.add('active');
		else btn.classList.remove('active');
	});
	tabs.forEach((tab, i) => {
		if (i === idx) tab.classList.add('active');
		else tab.classList.remove('active');
	});
}
