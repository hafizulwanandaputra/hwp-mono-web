// ========================================
// COPY CDN LINK
// ========================================

$(document).ready(function () {
	$("#copy-cdn-sans, #copy-cdn-serif, #copy-cdn-sans-unhinted, #copy-cdn-serif-unhinted").on("click", function () {
		const button = $(this);
		const inputId = button.attr("id").replace("copy-", "link-");
		const input = document.getElementById(inputId);

		if (!input) return;

		input.focus();
		input.select();
		input.setSelectionRange(0, input.value.length);

		let copied = false;

		try {
			copied = document.execCommand("copy");
		} catch (error) {
			console.error("Copy failed:", error);
		}

		if (copied) {
			const icon = button.find("i");

			icon.removeClass("fa-copy").addClass("fa-check");

			setTimeout(() => {
				icon.removeClass("fa-check").addClass("fa-copy");
			}, 1500);
		}

		input.blur();
	});
});
