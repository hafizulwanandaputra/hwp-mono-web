// ========================================
// TRY IT - FONT CUSTOMIZATION
// ========================================

import * as bootstrap from "https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js";

$(document).ready(function () {
	// ========================================
	// LOCAL STORAGE
	// ========================================

	const storage = {
		family: "tryFontFamily",
		slopes: "tryFontSlopes",
		size: "tryFontSize",
		weight: "tryFontWeight",
		text: "tryFontText",
		weight1: "fontWeight1",
		weight2: "fontWeight2",
	};

	// ========================================
	// ELEMENTS
	// ========================================

	const preview = $("#try-font");
	const largePreview = $(".large-preview");
	const textPreview = $(".text-preview");

	const fontFamilySans = $("#fontFamilySans");
	const fontFamilySerif = $("#fontFamilySerif");
	const fontSlopesRegular = $("#fontSlopesRegular");
	const fontSlopesItalic = $("#fontSlopesItalic");

	const fontSizeValue = $("#fontSizeValue");

	const fontSize = document.getElementById("fontSize");
	const fontWeight1 = document.getElementById("fontWeight1");
	const fontWeight2 = document.getElementById("fontWeight2");
	const fontWeight3 = document.getElementById("fontWeight3");

	// ========================================
	// RESTORE SAVED VALUES
	// ========================================

	const saved = {
		family: localStorage.getItem(storage.family) || "sans",
		slopes: localStorage.getItem(storage.slopes) || "normal",
		size: localStorage.getItem(storage.size) || "12",
		weight: localStorage.getItem(storage.weight) || "400",
		weight1: localStorage.getItem(storage.weight1) || "400",
		weight2: localStorage.getItem(storage.weight2) || "400",
		text: localStorage.getItem(storage.text) ?? "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
	};

	// ========================================
	// APPLY FONT FAMILY
	// ========================================

	function applyFontFamily(value) {
		preview.toggleClass("hwp-sans-font", value === "sans").toggleClass("hwp-serif-font", value === "serif");

		fontFamilySans.prop("checked", value === "sans");
		fontFamilySerif.prop("checked", value === "serif");

		localStorage.setItem(storage.family, value);
	}

	// ========================================
	// APPLY FONT SLOPES
	// ========================================

	function applyFontSlopes(value) {
		preview.toggleClass("fst-normal", value === "normal").toggleClass("fst-italic", value === "italic");

		fontSlopesRegular.prop("checked", value === "normal");
		fontSlopesItalic.prop("checked", value === "italic");

		localStorage.setItem(storage.slopes, value);
	}

	// ========================================
	// APPLY FONT SIZE
	// ========================================

	function applyFontSize(value) {
		const size = Number(value);

		if (!Number.isFinite(size) || size < 8 || size > 72) {
			return;
		}

		preview.css("font-size", `${size}pt`);

		fontSize.value = size;
		fontSizeValue.text(size);

		localStorage.setItem(storage.size, size);
	}

	// ========================================
	// APPLY FONT WEIGHT 1
	// ========================================

	function applyFontWeight1(value) {
		const weight = Number(value);

		if (!Number.isFinite(weight) || weight < 100 || weight > 900) {
			return;
		}

		largePreview.css("font-weight", weight);

		fontWeight1.value = weight;

		localStorage.setItem(storage.weight1, weight);
	}

	// ========================================
	// APPLY FONT WEIGHT 2
	// ========================================

	function applyFontWeight2(value) {
		const weight = Number(value);

		if (!Number.isFinite(weight) || weight < 100 || weight > 900) {
			return;
		}

		textPreview.css("font-weight", weight);

		fontWeight2.value = weight;

		localStorage.setItem(storage.weight2, weight);
	}

	// ========================================
	// APPLY FONT WEIGHT 3
	// ========================================

	function applyFontWeight3(value) {
		const weight = Number(value);

		if (!Number.isFinite(weight) || weight < 100 || weight > 900) {
			return;
		}

		preview.css("font-weight", weight);

		fontWeight3.value = weight;

		localStorage.setItem(storage.weight, weight);
	}

	// ========================================
	// RESTORE TEXT PREVIEW
	// ========================================

	preview.val(saved.text);

	// ========================================
	// INITIALIZE BOOTSTRAP RANGE
	// ========================================

	const rangeSize = bootstrap.Range.getInstance(fontSize.closest(".form-range"));

	const rangeWeight1 = bootstrap.Range.getInstance(fontWeight1.closest(".form-range"));

	const rangeWeight2 = bootstrap.Range.getInstance(fontWeight2.closest(".form-range"));

	const rangeWeight3 = bootstrap.Range.getInstance(fontWeight3.closest(".form-range"));

	// Pulihkan nilai slider
	fontSize.value = saved.size;
	fontWeight1.value = saved.weight1;
	fontWeight2.value = saved.weight2;
	fontWeight3.value = saved.weight;

	// Perbarui tampilan slider
	rangeSize?.update();
	rangeWeight1?.update();
	rangeWeight2?.update();
	rangeWeight3?.update();

	// ========================================
	// APPLY INITIAL SETTINGS
	// ========================================

	applyFontFamily(saved.family);
	applyFontSlopes(saved.slopes);

	applyFontSize(saved.size);
	applyFontWeight1(saved.weight1);
	applyFontWeight2(saved.weight2);
	applyFontWeight3(saved.weight);

	// ========================================
	// FONT FAMILY EVENT
	// ========================================

	fontFamilySans.add(fontFamilySerif).on("change", function () {
		applyFontFamily(this.value);
	});

	// ========================================
	// FONT SLOPES EVENT
	// ========================================

	fontSlopesRegular.add(fontSlopesItalic).on("change", function () {
		applyFontSlopes(this.value);
	});

	// ========================================
	// FONT SIZE EVENT
	// ========================================

	fontSize.addEventListener("changed.bs.range", event => {
		applyFontSize(event.value);
	});

	// ========================================
	// FONT WEIGHT 1 EVENT
	// ========================================

	fontWeight1.addEventListener("changed.bs.range", event => {
		applyFontWeight1(event.value);
	});

	// ========================================
	// FONT WEIGHT 2 EVENT
	// ========================================

	fontWeight2.addEventListener("changed.bs.range", event => {
		applyFontWeight2(event.value);
	});

	// ========================================
	// FONT WEIGHT 3 EVENT
	// ========================================

	fontWeight3.addEventListener("changed.bs.range", event => {
		applyFontWeight3(event.value);
	});

	// ========================================
	// TEXT PREVIEW EVENT
	// ========================================

	preview.on("input", function () {
		localStorage.setItem(storage.text, this.value);
	});
});
