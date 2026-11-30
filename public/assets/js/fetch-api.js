$(document).ready(function () {
	axios
		.get("/hwp-mono-web/data/latest-release.json")
		.then(function (response) {
			const release = response.data;

			const publishedAt = new Date(release.published_at).toLocaleDateString("id-ID", {
				day: "numeric",
				month: "long",
				year: "numeric",
			});

			$("#latest-version").text(release.tag_name);
			$("#published-at").text(publishedAt);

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
