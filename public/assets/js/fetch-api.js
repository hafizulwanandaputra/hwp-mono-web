$(document).ready(function () {
	axios
		.get("/data/latest-release.json")
		.then(function (response) {
			const release = response.data;

			const publishedAt = new Date(release.published_at).toLocaleDateString("en-US", {
				day: "numeric",
				month: "long",
				year: "numeric",
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit",
				hour12: false,
				timeZone: "UTC",
			});

			$("#latest-version").html(`${release.tag_name}<br><small>${publishedAt} UTC</small>`);

			if (release.browser_download_url) {
				$("#download-link").removeClass("disabled").removeAttr("aria-disabled").attr("href", release.browser_download_url);
			} else {
				$("#download-link").addClass("disabled").attr("aria-disabled", "true").removeAttr("href");
			}
		})
		.catch(function (error) {
			console.error("Release Error:", error);

			$("#latest-version").text("Failed to fetch version number");
			$("#published-at").text("-");

			$("#download-link").addClass("disabled").attr("aria-disabled", "true").removeAttr("href");
		});
});
