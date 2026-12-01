// ========================================
// TRY IT - FONT CUSTOMIZATION
// ========================================

import * as bootstrap from "https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js";

$(document).ready(function () {
	// ========================================
	// LOCAL STORAGE
	// ========================================

	const storage = {
		family1: "tryFontFamily1",
		family2: "tryFontFamily2",
		family3: "tryFontFamily3",
		slopes1: "tryFontSlopes1",
		slopes2: "tryFontSlopes2",
		slopes3: "tryFontSlopes3",
		size: "tryFontSize",
		weight: "tryFontWeight",
		text: "tryFontText",
		weight1: "fontWeight1",
		weight2: "fontWeight2",
		lang: "tryFontLang",
	};

	// ========================================
	// ELEMENTS
	// ========================================

	const preview = $("#try-font");
	const reset = $("#fontReset");
	const largePreview = $(".large-preview");
	const textPreview = $(".text-preview");

	const fontFamily1Sans = $("#fontFamily1Sans");
	const fontFamily1Serif = $("#fontFamily1Serif");
	const fontFamily2Sans = $("#fontFamily2Sans");
	const fontFamily2Serif = $("#fontFamily2Serif");
	const fontFamily3Sans = $("#fontFamily3Sans");
	const fontFamily3Serif = $("#fontFamily3Serif");
	const fontSlopes1Regular = $("#fontSlopes1Regular");
	const fontSlopes1Italic = $("#fontSlopes1Italic");
	const fontSlopes2Regular = $("#fontSlopes2Regular");
	const fontSlopes2Italic = $("#fontSlopes2Italic");
	const fontSlopes3Regular = $("#fontSlopes3Regular");
	const fontSlopes3Italic = $("#fontSlopes3Italic");

	const fontSizeValue = $("#fontSizeValue");
	const fontWeight1Value = $("#fontWeight1Value");
	const fontWeight2Value = $("#fontWeight2Value");
	const fontWeight3Value = $("#fontWeight3Value");

	const fontSize = document.getElementById("fontSize");
	const fontWeight1 = document.getElementById("fontWeight1");
	const fontWeight2 = document.getElementById("fontWeight2");
	const fontWeight3 = document.getElementById("fontWeight3");

	const fontLang = document.getElementById("fontLang");

	// ========================================
	// RESTORE SAVED VALUES
	// ========================================

	const defaultText = `AMONG the many valuable contributions of William Dwight Whitney to linguistic science is one especially important and fundamental principle. It may be stated in these words. In explaining the prehistoric phenomena of language we must assume no other factors than those which we are able to observe and estimate in the historical period of language development. The factors that produced changes in human speech five thousand or ten thousand years ago cannot have been essentially different from those which are now operating to transform living languages. On the basis of this principle we look to-day at a much-discussed problem of Indo-European philology with views very different from the views held by the founders of Comparative Philology and their immediate successors. I refer to the problem, how the Indo-European people came to assign gender to nouns, to distinguish between masculine, feminine, and neuter. This question is of interest to others besides philologists. What man of culture who has learned languages such as the Greek, Latin, or French has not at times wondered that objects which have no possible connection with the natural gender of animals appear constantly in the language as male or female? In German, for example, it is der fuss, but die hand; der geist, but die seele; in Latin, hīc hortus, hīc animus, hīc amor, but haec planta, haec anima, haec felicitas; in Greek, ὁ πλοῦτος, ὁ οἶκος, but ἡ πενία, ἡ οἰκία.
 
This gender distinction pervades all the older Indo-European languages, and must therefore be regarded as having its origin in the time of the pro-ethnic Indo-European community. Not only is the subject itself full of interest, but also the treatment it has received from the philological research of our century. The various efforts made to solve the problem may very aptly illustrate an essential difference which exists between the theories of language development held in the beginning and middle of this century and those which prevail to-day, — a difference of method existing not in comparative linguistics alone, but also in other fields of philological and historical research that border on it.`;

	const saved = {
		family1: localStorage.getItem(storage.family1) || "sans",
		slopes1: localStorage.getItem(storage.slopes1) || "normal",
		family2: localStorage.getItem(storage.family2) || "sans",
		slopes2: localStorage.getItem(storage.slopes2) || "normal",
		family3: localStorage.getItem(storage.family3) || "sans",
		slopes3: localStorage.getItem(storage.slopes3) || "normal",
		size: localStorage.getItem(storage.size) || "12",
		weight: localStorage.getItem(storage.weight) || "400",
		weight1: localStorage.getItem(storage.weight1) || "400",
		weight2: localStorage.getItem(storage.weight2) || "400",
		lang: localStorage.getItem(storage.lang) || "",
		text: localStorage.getItem(storage.text) ?? defaultText,
	};

	// ========================================
	// APPLY FONT FAMILY
	// ========================================

	function applyFontFamily1(value) {
		largePreview.toggleClass("hwp-sans-font", value === "sans").toggleClass("hwp-serif-font", value === "serif");

		fontFamily1Sans.prop("checked", value === "sans");
		fontFamily1Serif.prop("checked", value === "serif");

		localStorage.setItem(storage.family1, value);
	}
	function applyFontFamily2(value) {
		textPreview.toggleClass("hwp-sans-font", value === "sans").toggleClass("hwp-serif-font", value === "serif");

		fontFamily2Sans.prop("checked", value === "sans");
		fontFamily2Serif.prop("checked", value === "serif");

		localStorage.setItem(storage.family2, value);
	}
	function applyFontFamily3(value) {
		preview.toggleClass("hwp-sans-font", value === "sans").toggleClass("hwp-serif-font", value === "serif");

		fontFamily3Sans.prop("checked", value === "sans");
		fontFamily3Serif.prop("checked", value === "serif");

		localStorage.setItem(storage.family3, value);
	}

	// ========================================
	// APPLY FONT SLOPES
	// ========================================

	function applyFontSlopes1(value) {
		largePreview.toggleClass("fst-normal", value === "normal").toggleClass("fst-italic", value === "italic");

		fontSlopes1Regular.prop("checked", value === "normal");
		fontSlopes1Italic.prop("checked", value === "italic");

		localStorage.setItem(storage.slopes1, value);
	}
	function applyFontSlopes2(value) {
		textPreview.toggleClass("fst-normal", value === "normal").toggleClass("fst-italic", value === "italic");

		fontSlopes2Regular.prop("checked", value === "normal");
		fontSlopes2Italic.prop("checked", value === "italic");

		localStorage.setItem(storage.slopes2, value);
	}
	function applyFontSlopes3(value) {
		preview.toggleClass("fst-normal", value === "normal").toggleClass("fst-italic", value === "italic");

		fontSlopes3Regular.prop("checked", value === "normal");
		fontSlopes3Italic.prop("checked", value === "italic");

		localStorage.setItem(storage.slopes3, value);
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
	// APPLY LANGUAGE
	// ========================================

	function applyLang(value) {
		value = value.trim();

		if (value === "") {
			preview.removeAttr("lang");
			localStorage.removeItem(storage.lang);
			fontLang.value = "";
			return;
		}

		preview.attr("lang", value);

		fontLang.value = value;

		localStorage.setItem(storage.lang, value);
	}

	// ========================================
	// APPLY FONT WEIGHT
	// ========================================

	function applyFontWeight1(value) {
		const weight = Number(value);

		if (!Number.isFinite(weight) || weight < 100 || weight > 900) {
			return;
		}

		largePreview.css("font-weight", weight);

		fontWeight1.value = weight;
		fontWeight1Value.text(weight);

		localStorage.setItem(storage.weight1, weight);
	}
	function applyFontWeight2(value) {
		const weight = Number(value);

		if (!Number.isFinite(weight) || weight < 100 || weight > 900) {
			return;
		}

		textPreview.css("font-weight", weight);

		fontWeight2.value = weight;
		fontWeight2Value.text(weight);

		localStorage.setItem(storage.weight2, weight);
	}
	function applyFontWeight3(value) {
		const weight = Number(value);

		if (!Number.isFinite(weight) || weight < 100 || weight > 900) {
			return;
		}

		preview.css("font-weight", weight);

		fontWeight3.value = weight;
		fontWeight3Value.text(weight);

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

	// Restore slider values
	fontSize.value = saved.size;
	fontWeight1.value = saved.weight1;
	fontWeight2.value = saved.weight2;
	fontWeight3.value = saved.weight;

	// Update slider UI
	rangeSize?.update();
	rangeWeight1?.update();
	rangeWeight2?.update();
	rangeWeight3?.update();

	// ========================================
	// APPLY INITIAL SETTINGS
	// ========================================

	applyFontFamily1(saved.family1);
	applyFontSlopes1(saved.slopes1);
	applyFontFamily2(saved.family2);
	applyFontSlopes2(saved.slopes2);
	applyFontFamily3(saved.family3);
	applyFontSlopes3(saved.slopes3);

	applyFontSize(saved.size);
	applyFontWeight1(saved.weight1);
	applyFontWeight2(saved.weight2);
	applyFontWeight3(saved.weight);
	applyLang(saved.lang);

	// ========================================
	// FONT FAMILY EVENT
	// ========================================

	fontFamily1Sans.add(fontFamily1Serif).on("change", function () {
		applyFontFamily1(this.value);
	});
	fontFamily2Sans.add(fontFamily2Serif).on("change", function () {
		applyFontFamily2(this.value);
	});
	fontFamily3Sans.add(fontFamily3Serif).on("change", function () {
		applyFontFamily3(this.value);
	});

	// ========================================
	// FONT SLOPES EVENT
	// ========================================

	fontSlopes1Regular.add(fontSlopes1Italic).on("change", function () {
		applyFontSlopes1(this.value);
	});
	fontSlopes2Regular.add(fontSlopes2Italic).on("change", function () {
		applyFontSlopes2(this.value);
	});
	fontSlopes3Regular.add(fontSlopes3Italic).on("change", function () {
		applyFontSlopes3(this.value);
	});

	// ========================================
	// FONT SIZE EVENT
	// ========================================

	fontSize.addEventListener("changed.bs.range", event => {
		applyFontSize(event.value);
	});

	// ========================================
	// FONT WEIGHT EVENT
	// ========================================

	fontWeight1.addEventListener("changed.bs.range", event => {
		applyFontWeight1(event.value);
	});
	fontWeight2.addEventListener("changed.bs.range", event => {
		applyFontWeight2(event.value);
	});
	fontWeight3.addEventListener("changed.bs.range", event => {
		applyFontWeight3(event.value);
	});

	// ========================================
	// LANGUAGE EVENT
	// ========================================

	fontLang.addEventListener("change", function () {
		applyLang(this.value);
	});

	// ========================================
	// TEXT PREVIEW EVENT
	// ========================================

	preview.on("input", function () {
		localStorage.setItem(storage.text, this.value);
	});

	reset.on("click", function () {
		localStorage.removeItem(storage.text);
		preview.val(defaultText);
	});
});
