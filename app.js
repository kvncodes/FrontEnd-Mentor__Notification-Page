const readButton = document.querySelector("#read");
const notiCount = document.querySelector("#notiCount");

const notiTitle = document.querySelectorAll(".notification-text h2");

readButton.addEventListener("click", () => {
	console.log("clikc");
	notiCount.textContent = "0";

	for (let t of notiTitle) {
		t.style.setProperty("--after-display", "none");
	}
});
