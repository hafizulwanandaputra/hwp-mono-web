$(document).ready(function () {
	const changelogButton = $("#changelog-btn");
	const changelogDialog = $("#changelogDialog");
	const changelogContents = $("#changelogContents");

	const changelogURL = "https://cdn.jsdelivr.net/gh/hafizulwanandaputra/hwp-mono-font@main/CHANGELOG.txt";

	let isLoaded = false;
	let isLoading = false;

	function formatChangelog(text) {
		// Escape HTML agar konten TXT tidak dieksekusi sebagai HTML.
		const escaped = $("<div>").text(text).html();

		// Deteksi URL HTTP/HTTPS.
		const urlRegex = /(https?:\/\/[^\s<]+)/g;

		return escaped.replace(urlRegex, function (url) {
			// Pisahkan tanda baca di akhir URL.
			const match = url.match(/[.,!?;:)\]}]+$/);
			const punctuation = match ? match[0] : "";
			const cleanURL = punctuation ? url.slice(0, -punctuation.length) : url;

			return `<a href="${cleanURL}" target="_blank" rel="noopener noreferrer">${cleanURL}</a>${punctuation}`;
		});
	}

	changelogButton.on("click", function () {
		// Tampilkan dialog
		const dialog = changelogDialog[0];

		if (!dialog.open) {
			dialog.showModal();
		}

		// Hindari fetch berulang
		if (isLoaded || isLoading) {
			return;
		}

		isLoading = true;

		changelogContents.removeClass("text-danger").text("Loading contents, please wait!...");

		axios
			.get(changelogURL, {
				responseType: "text",
				timeout: 15000,
			})
			.then(function (response) {
				changelogContents.html(formatChangelog(response.data));
				isLoaded = true;
			})
			.catch(function (error) {
				console.error("Failed to load changelog:", error);

				let errorMessage = "Failed to load changelog.";

				if (error.response) {
					errorMessage += `\nHTTP ${error.response.status} ${error.response.statusText}`;
				} else if (error.request) {
					errorMessage += "\nNo response received from the server.";
				} else {
					errorMessage += `\n${error.message}`;
				}

				changelogContents.addClass("text-danger").text(errorMessage);
			})
			.finally(function () {
				isLoading = false;
			});
	});
});
