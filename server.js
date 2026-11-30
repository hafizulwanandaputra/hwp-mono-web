require("dotenv").config();

const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const apiUrl = "https://api.github.com/repos/hafizulwanandaputra/hwp-mono-font/releases/latest";

// GitHub Release API
app.get("/data/latest-release.json", async (req, res) => {
	try {
		const headers = {
			Accept: "application/vnd.github+json",
		};

		if (process.env.GITHUB_TOKEN) {
			headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
		}

		const response = await axios.get(apiUrl, { headers });
		const release = response.data;

		res.json({
			tag_name: release.tag_name,
			published_at: release.published_at,
			browser_download_url: release.assets[0]?.browser_download_url || null,
		});
	} catch (error) {
		console.error("GitHub API Error:", error.response?.data || error.message);

		res.status(500).json({
			error: "Failed to fetch GitHub release",
		});
	}
});

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
	console.log(`Development server: http://localhost:${PORT}`);
});
