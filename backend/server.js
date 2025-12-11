const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs-extra");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Create uploads directories if they don't exist
const uploadsDir = path.join(__dirname, "uploads");
const magazinesDir = path.join(uploadsDir, "magazines");
const videosDir = path.join(uploadsDir, "videos");

[uploadsDir, magazinesDir, videosDir].forEach((dir) => {
	if (!fs.existsSync(dir)) {
		fs.mkdirSync(dir, { recursive: true });
	}
});

// Configure storage for magazines
const magazineStorage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, magazinesDir);
	},
	filename: (req, file, cb) => {
		// Create safe filename with timestamp
		const originalName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, "_");
		const timestamp = Date.now();
		const fileName = `${timestamp}_${originalName}`;
		cb(null, fileName);
	},
});

// Configure storage for videos
const videoStorage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, videosDir);
	},
	filename: (req, file, cb) => {
		const originalName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, "_");
		const timestamp = Date.now();
		const fileName = `${timestamp}_${originalName}`;
		cb(null, fileName);
	},
});

// File filter for magazines
const magazineFileFilter = (req, file, cb) => {
	const allowedTypes = [
		"application/pdf",
		"image/jpeg",
		"image/jpg",
		"image/png",
		"image/gif",
		"image/webp",
	];

	if (allowedTypes.includes(file.mimetype)) {
		cb(null, true);
	} else {
		cb(new Error("Invalid file type. Only PDF and images are allowed."), false);
	}
};

// File filter for videos
const videoFileFilter = (req, file, cb) => {
	const allowedTypes = [
		"video/mp4",
		"video/mpeg",
		"video/quicktime",
		"video/webm",
		"video/x-msvideo",
	];

	if (allowedTypes.includes(file.mimetype)) {
		cb(null, true);
	} else {
		cb(new Error("Invalid file type. Only video files are allowed."), false);
	}
};

// Create upload instances
const uploadMagazine = multer({
	storage: magazineStorage,
	fileFilter: magazineFileFilter,
	limits: {
		fileSize: 50 * 1024 * 1024, // 50MB limit
	},
});

const uploadVideo = multer({
	storage: videoStorage,
	fileFilter: videoFileFilter,
	limits: {
		fileSize: 200 * 1024 * 1024, // 200MB limit
	},
});

// Store metadata in memory (in production, use a database)
let magazines = [];
let videos = [];

// Helper function to get file size
const getFileSize = (filePath) => {
	try {
		const stats = fs.statSync(filePath);
		const sizeInMB = (stats.size / (1024 * 1024)).toFixed(2);
		return `${sizeInMB} MB`;
	} catch (error) {
		return "Unknown";
	}
};

// Helper function to scan directory and update metadata
const scanUploadsDirectory = () => {
	// Scan magazines
	try {
		const magazineFiles = fs.readdirSync(magazinesDir);
		magazines = magazineFiles.map((filename) => {
			const filePath = path.join(magazinesDir, filename);
			const stats = fs.statSync(filePath);

			// Extract title from filename (remove timestamp and extension)
			const nameWithoutExt = path.parse(filename).name;
			const title = nameWithoutExt.replace(/^\d+_/, "").replace(/_/g, " ");

			return {
				id: filename,
				title: title.charAt(0).toUpperCase() + title.slice(1),
				fileName: filename,
				originalName: filename.replace(/^\d+_/, ""),
				size: getFileSize(filePath),
				type: path.extname(filename).toLowerCase().replace(".", ""),
				uploadedAt: stats.mtime.toISOString(),
				url: `/uploads/magazines/${filename}`,
				thumbnailUrl:
					path.extname(filename).toLowerCase() === ".pdf"
						? null
						: `/uploads/magazines/${filename}`,
			};
		});
	} catch (error) {
		console.error("Error scanning magazines:", error);
		magazines = [];
	}

	// Scan videos
	try {
		const videoFiles = fs.readdirSync(videosDir);
		videos = videoFiles.map((filename) => {
			const filePath = path.join(videosDir, filename);
			const stats = fs.statSync(filePath);

			const nameWithoutExt = path.parse(filename).name;
			const title = nameWithoutExt.replace(/^\d+_/, "").replace(/_/g, " ");

			return {
				id: filename,
				title: title.charAt(0).toUpperCase() + title.slice(1),
				fileName: filename,
				originalName: filename.replace(/^\d+_/, ""),
				size: getFileSize(filePath),
				type: "video",
				uploadedAt: stats.mtime.toISOString(),
				url: `/uploads/videos/${filename}`,
				thumbnailUrl: null,
			};
		});
	} catch (error) {
		console.error("Error scanning videos:", error);
		videos = [];
	}
};

// Initial scan
scanUploadsDirectory();

// Serve static files from uploads directory
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API Routes

// Get all magazines
app.get("/api/magazines", (req, res) => {
	scanUploadsDirectory(); // Refresh data
	res.json(magazines);
});

// Get all videos
app.get("/api/videos", (req, res) => {
	scanUploadsDirectory(); // Refresh data
	res.json(videos);
});

// Upload magazine
app.post("/api/upload/magazine", uploadMagazine.single("file"), (req, res) => {
	try {
		if (!req.file) {
			return res.status(400).json({ error: "No file uploaded" });
		}

		const { title, date } = req.body;

		// Create metadata
		const magazine = {
			id: req.file.filename,
			title: title || req.file.originalname,
			date: date || new Date().toISOString().split("T")[0],
			fileName: req.file.filename,
			originalName: req.file.originalname,
			size: getFileSize(req.file.path),
			type: path.extname(req.file.filename).toLowerCase().replace(".", ""),
			uploadedAt: new Date().toISOString(),
			url: `/uploads/magazines/${req.file.filename}`,
			thumbnailUrl: req.file.mimetype.startsWith("image")
				? `/uploads/magazines/${req.file.filename}`
				: null,
		};

		// Add to in-memory storage
		magazines.push(magazine);

		res.status(201).json({
			success: true,
			message: "Magazine uploaded successfully",
			magazine: magazine,
		});
	} catch (error) {
		console.error("Upload error:", error);
		res.status(500).json({ error: error.message });
	}
});

// Upload video
app.post("/api/upload/video", uploadVideo.single("file"), (req, res) => {
	try {
		if (!req.file) {
			return res.status(400).json({ error: "No file uploaded" });
		}

		const { title, date, duration } = req.body;

		// Create metadata
		const video = {
			id: req.file.filename,
			title: title || req.file.originalname,
			date: date || new Date().toISOString().split("T")[0],
			duration: duration || "00:00",
			fileName: req.file.filename,
			originalName: req.file.originalname,
			size: getFileSize(req.file.path),
			type: "video",
			uploadedAt: new Date().toISOString(),
			url: `/uploads/videos/${req.file.filename}`,
		};

		// Add to in-memory storage
		videos.push(video);

		res.status(201).json({
			success: true,
			message: "Video uploaded successfully",
			video: video,
		});
	} catch (error) {
		console.error("Upload error:", error);
		res.status(500).json({ error: error.message });
	}
});

// Delete magazine
app.delete("/api/magazine/:id", (req, res) => {
	try {
		const filePath = path.join(magazinesDir, req.params.id);

		if (fs.existsSync(filePath)) {
			fs.unlinkSync(filePath);
			magazines = magazines.filter((mag) => mag.id !== req.params.id);
			res.json({ success: true, message: "File deleted successfully" });
		} else {
			res.status(404).json({ error: "File not found" });
		}
	} catch (error) {
		console.error("Delete error:", error);
		res.status(500).json({ error: error.message });
	}
});

// Delete video
app.delete("/api/video/:id", (req, res) => {
	try {
		const filePath = path.join(videosDir, req.params.id);

		if (fs.existsSync(filePath)) {
			fs.unlinkSync(filePath);
			videos = videos.filter((vid) => vid.id !== req.params.id);
			res.json({ success: true, message: "File deleted successfully" });
		} else {
			res.status(404).json({ error: "File not found" });
		}
	} catch (error) {
		console.error("Delete error:", error);
		res.status(500).json({ error: error.message });
	}
});

// Get server info
app.get("/api/info", (req, res) => {
	scanUploadsDirectory();
	res.json({
		server: "Science Blog Backend",
		version: "1.0.0",
		uploadsPath: uploadsDir,
		stats: {
			magazines: magazines.length,
			videos: videos.length,
			totalSize:
				magazines
					.concat(videos)
					.reduce((acc, item) => {
						const size = parseFloat(item.size) || 0;
						return acc + size;
					}, 0)
					.toFixed(2) + " MB",
		},
	});
});

// Error handling middleware
app.use((err, req, res, next) => {
	if (err instanceof multer.MulterError) {
		if (err.code === "LIMIT_FILE_SIZE") {
			return res.status(400).json({ error: "File size too large" });
		}
		return res.status(400).json({ error: err.message });
	}

	console.error(err);
	res.status(500).json({ error: "Internal server error" });
});

// Start server
app.listen(PORT, () => {
	console.log(`Backend server running on http://localhost:${PORT}`);
	console.log(`Uploads directory: ${uploadsDir}`);
	console.log(`Magazines: ${magazines.length} files`);
	console.log(`Videos: ${videos.length} files`);
});
