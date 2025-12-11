import React, { useState, useRef, useEffect } from "react";
import "./AdminPanel.css";

const API_BASE_URL = "http://localhost:5000/api";

function AdminPanel() {
	const [magazines, setMagazines] = useState([]);
	const [videos, setVideos] = useState([]);
	const [loading, setLoading] = useState({ magazines: false, videos: false });
	const [uploading, setUploading] = useState({ magazine: false, video: false });
	const [error, setError] = useState("");

	const [newMagazine, setNewMagazine] = useState({
		title: "",
		date: "",
		file: null,
		fileName: "",
	});

	const [newVideo, setNewVideo] = useState({
		title: "",
		duration: "",
		date: "",
		file: null,
		fileName: "",
	});

	// Refs for file inputs
	const magazineFileInputRef = useRef(null);
	const videoFileInputRef = useRef(null);

	// Fetch data on component mount
	useEffect(() => {
		fetchMagazines();
		fetchVideos();
	}, []);

	const fetchMagazines = async () => {
		try {
			setLoading((prev) => ({ ...prev, magazines: true }));
			const response = await fetch(`${API_BASE_URL}/magazines`);
			if (!response.ok) throw new Error("Failed to fetch magazines");
			const data = await response.json();
			setMagazines(data);
		} catch (error) {
			console.error("Error fetching magazines:", error);
			setError(`Failed to load magazines: ${error.message}`);
		} finally {
			setLoading((prev) => ({ ...prev, magazines: false }));
		}
	};

	const fetchVideos = async () => {
		try {
			setLoading((prev) => ({ ...prev, videos: true }));
			const response = await fetch(`${API_BASE_URL}/videos`);
			if (!response.ok) throw new Error("Failed to fetch videos");
			const data = await response.json();
			setVideos(data);
		} catch (error) {
			console.error("Error fetching videos:", error);
			setError(`Failed to load videos: ${error.message}`);
		} finally {
			setLoading((prev) => ({ ...prev, videos: false }));
		}
	};

	const handleMagazineFileChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			setNewMagazine({
				...newMagazine,
				file: file,
				fileName: file.name,
			});
		}
	};

	const handleVideoFileChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			setNewVideo({
				...newVideo,
				file: file,
				fileName: file.name,
			});
		}
	};

	const handleMagazineUpload = async (e) => {
		e.preventDefault();
		setError("");

		if (!newMagazine.title || !newMagazine.date) {
			setError("Please fill in all required fields (Title and Date)");
			return;
		}

		if (!newMagazine.file) {
			setError("Please select a file to upload");
			return;
		}

		try {
			setUploading((prev) => ({ ...prev, magazine: true }));

			const formData = new FormData();
			formData.append("file", newMagazine.file);
			formData.append("title", newMagazine.title);
			formData.append("date", newMagazine.date);

			const response = await fetch(`${API_BASE_URL}/upload/magazine`, {
				method: "POST",
				body: formData,
			});

			const result = await response.json();

			if (!response.ok) {
				throw new Error(result.error || "Upload failed");
			}

			// Refresh magazines list
			await fetchMagazines();

			// Reset form
			setNewMagazine({
				title: "",
				date: "",
				file: null,
				fileName: "",
			});

			if (magazineFileInputRef.current) {
				magazineFileInputRef.current.value = "";
			}

			alert(`✅ Magazine "${newMagazine.title}" uploaded successfully!`);
		} catch (error) {
			console.error("Upload error:", error);
			setError(`Upload failed: ${error.message}`);
			alert(`❌ Upload failed: ${error.message}`);
		} finally {
			setUploading((prev) => ({ ...prev, magazine: false }));
		}
	};

	const handleVideoUpload = async (e) => {
		e.preventDefault();
		setError("");

		if (!newVideo.title || !newVideo.date) {
			setError("Please fill in all required fields (Title and Date)");
			return;
		}

		if (!newVideo.file) {
			setError("Please select a video file to upload");
			return;
		}

		try {
			setUploading((prev) => ({ ...prev, video: true }));

			const formData = new FormData();
			formData.append("file", newVideo.file);
			formData.append("title", newVideo.title);
			formData.append("date", newVideo.date);
			formData.append("duration", newVideo.duration || "00:00");

			const response = await fetch(`${API_BASE_URL}/upload/video`, {
				method: "POST",
				body: formData,
			});

			const result = await response.json();

			if (!response.ok) {
				throw new Error(result.error || "Upload failed");
			}

			// Refresh videos list
			await fetchVideos();

			// Reset form
			setNewVideo({
				title: "",
				duration: "",
				date: "",
				file: null,
				fileName: "",
			});

			if (videoFileInputRef.current) {
				videoFileInputRef.current.value = "";
			}

			alert(`✅ Video "${newVideo.title}" uploaded successfully!`);
		} catch (error) {
			console.error("Upload error:", error);
			setError(`Upload failed: ${error.message}`);
			alert(`❌ Upload failed: ${error.message}`);
		} finally {
			setUploading((prev) => ({ ...prev, video: false }));
		}
	};

	const handleFileAreaClick = (type) => {
		if (type === "magazine") {
			magazineFileInputRef.current?.click();
		} else if (type === "video") {
			videoFileInputRef.current?.click();
		}
	};

	const handleDragOver = (e) => {
		e.preventDefault();
		e.stopPropagation();
	};

	const handleDrop = (e, type) => {
		e.preventDefault();
		e.stopPropagation();

		const files = e.dataTransfer.files;
		if (files && files.length > 0) {
			const file = files[0];

			if (type === "magazine") {
				setNewMagazine({
					...newMagazine,
					file: file,
					fileName: file.name,
				});
			} else if (type === "video") {
				setNewVideo({
					...newVideo,
					file: file,
					fileName: file.name,
				});
			}
		}
	};

	const handleDeleteMagazine = async (id, title) => {
		if (!window.confirm(`Are you sure you want to delete "${title}"?`)) {
			return;
		}

		try {
			const response = await fetch(`${API_BASE_URL}/magazine/${id}`, {
				method: "DELETE",
			});

			if (!response.ok) {
				throw new Error("Delete failed");
			}

			// Refresh magazines list
			await fetchMagazines();
			alert(`✅ Magazine "${title}" deleted successfully!`);
		} catch (error) {
			console.error("Delete error:", error);
			alert(`❌ Delete failed: ${error.message}`);
		}
	};

	const handleDeleteVideo = async (id, title) => {
		if (!window.confirm(`Are you sure you want to delete "${title}"?`)) {
			return;
		}

		try {
			const response = await fetch(`${API_BASE_URL}/video/${id}`, {
				method: "DELETE",
			});

			if (!response.ok) {
				throw new Error("Delete failed");
			}

			// Refresh videos list
			await fetchVideos();
			alert(`✅ Video "${title}" deleted successfully!`);
		} catch (error) {
			console.error("Delete error:", error);
			alert(`❌ Delete failed: ${error.message}`);
		}
	};

	return (
		<div className="admin-panel">
			<h1 className="section-title">Admin Panel</h1>

			{error && (
				<div className="error-message">
					<strong>Error:</strong> {error}
				</div>
			)}

			<div className="admin-grid">
				<div className="upload-section">
					<h2>Upload E-Magazine</h2>

					{/* Hidden file input */}
					<input
						type="file"
						ref={magazineFileInputRef}
						style={{ display: "none" }}
						accept=".pdf,.jpg,.jpeg,.png,.gif,.webp"
						onChange={handleMagazineFileChange}
					/>

					<div
						className="upload-area"
						onClick={() => handleFileAreaClick("magazine")}
						onDragOver={handleDragOver}
						onDrop={(e) => handleDrop(e, "magazine")}
					>
						<div className="upload-icon">📰</div>
						<h3>Drop E-Magazine files here</h3>
						<p>PDF or images (Max 50MB)</p>
						<p className="upload-hint">Click to select files or drag & drop</p>

						{newMagazine.fileName && (
							<div className="selected-file">
								📎 Selected: {newMagazine.fileName}
							</div>
						)}
					</div>

					<form onSubmit={handleMagazineUpload} className="upload-form">
						<div className="form-group">
							<label>Magazine Title *</label>
							<input
								type="text"
								value={newMagazine.title}
								onChange={(e) =>
									setNewMagazine({ ...newMagazine, title: e.target.value })
								}
								placeholder="Enter magazine title"
								required
								disabled={uploading.magazine}
							/>
						</div>

						<div className="form-group">
							<label>Publication Date *</label>
							<input
								type="date"
								value={newMagazine.date}
								onChange={(e) =>
									setNewMagazine({ ...newMagazine, date: e.target.value })
								}
								required
								disabled={uploading.magazine}
							/>
						</div>

						<div className="form-group">
							<label>Selected File</label>
							<div className="file-info">
								{newMagazine.fileName ? (
									<span className="file-name">📎 {newMagazine.fileName}</span>
								) : (
									<span className="no-file">No file selected</span>
								)}
								<button
									type="button"
									className="browse-btn"
									onClick={() => handleFileAreaClick("magazine")}
									disabled={uploading.magazine}
								>
									Browse...
								</button>
							</div>
						</div>

						<button
							type="submit"
							className="upload-btn"
							disabled={!newMagazine.file || uploading.magazine}
						>
							{uploading.magazine
								? "Uploading to Server..."
								: newMagazine.file
								? "Upload Magazine"
								: "Select a file first"}
						</button>
					</form>
				</div>

				<div className="upload-section">
					<h2>Upload Video</h2>

					{/* Hidden file input */}
					<input
						type="file"
						ref={videoFileInputRef}
						style={{ display: "none" }}
						accept=".mp4,.mov,.webm,.avi"
						onChange={handleVideoFileChange}
					/>

					<div
						className="upload-area"
						onClick={() => handleFileAreaClick("video")}
						onDragOver={handleDragOver}
						onDrop={(e) => handleDrop(e, "video")}
					>
						<div className="upload-icon">🎬</div>
						<h3>Drop video files here</h3>
						<p>MP4, MOV, WebM, or AVI format (Max 200MB)</p>
						<p className="upload-hint">Click to select files or drag & drop</p>

						{newVideo.fileName && (
							<div className="selected-file">
								🎬 Selected: {newVideo.fileName}
							</div>
						)}
					</div>

					<form onSubmit={handleVideoUpload} className="upload-form">
						<div className="form-group">
							<label>Video Title *</label>
							<input
								type="text"
								value={newVideo.title}
								onChange={(e) =>
									setNewVideo({ ...newVideo, title: e.target.value })
								}
								placeholder="Enter video title"
								required
								disabled={uploading.video}
							/>
						</div>

						<div className="form-row">
							<div className="form-group">
								<label>Publication Date *</label>
								<input
									type="date"
									value={newVideo.date}
									onChange={(e) =>
										setNewVideo({ ...newVideo, date: e.target.value })
									}
									required
									disabled={uploading.video}
								/>
							</div>

							<div className="form-group">
								<label>Duration (optional)</label>
								<input
									type="text"
									value={newVideo.duration}
									onChange={(e) =>
										setNewVideo({ ...newVideo, duration: e.target.value })
									}
									placeholder="e.g., 45:30"
									disabled={uploading.video}
								/>
							</div>
						</div>

						<div className="form-group">
							<label>Selected Video</label>
							<div className="file-info">
								{newVideo.fileName ? (
									<span className="file-name">🎬 {newVideo.fileName}</span>
								) : (
									<span className="no-file">No video selected</span>
								)}
								<button
									type="button"
									className="browse-btn"
									onClick={() => handleFileAreaClick("video")}
									disabled={uploading.video}
								>
									Browse...
								</button>
							</div>
						</div>

						<button
							type="submit"
							className="upload-btn"
							disabled={!newVideo.file || uploading.video}
						>
							{uploading.video
								? "Uploading to Server..."
								: newVideo.file
								? "Upload Video"
								: "Select a video first"}
						</button>
					</form>
				</div>
			</div>

			<div className="uploads-preview">
				<div className="preview-section">
					<div className="section-header">
						<h3>Magazines on Server ({magazines.length})</h3>
						<button
							onClick={fetchMagazines}
							className="refresh-btn"
							disabled={loading.magazines}
						>
							{loading.magazines ? "Refreshing..." : "🔄 Refresh"}
						</button>
					</div>

					{loading.magazines ? (
						<div className="loading">Loading magazines...</div>
					) : magazines.length === 0 ? (
						<div className="no-data">No magazines uploaded yet.</div>
					) : (
						<div className="preview-list">
							{magazines.map((magazine) => (
								<div key={magazine.id} className="preview-item">
									<div className="preview-icon">
										{magazine.type === "pdf" ? "📕" : "🖼️"}
									</div>
									<div className="preview-details">
										<h4>{magazine.title}</h4>
										<p>
											Date: {magazine.date} • Size: {magazine.size}
											<br />
											<small>
												File: {magazine.originalName || magazine.fileName}
											</small>
											<br />
											<div className="file-actions">
												<a
													href={`http://localhost:5000${magazine.url}`}
													target="_blank"
													rel="noopener noreferrer"
													className="download-link"
												>
													🔗 View/Download
												</a>
												<button
													onClick={() =>
														handleDeleteMagazine(magazine.id, magazine.title)
													}
													className="delete-btn"
												>
													🗑️ Delete
												</button>
											</div>
										</p>
									</div>
								</div>
							))}
						</div>
					)}
				</div>

				<div className="preview-section">
					<div className="section-header">
						<h3>Videos on Server ({videos.length})</h3>
						<button
							onClick={fetchVideos}
							className="refresh-btn"
							disabled={loading.videos}
						>
							{loading.videos ? "Refreshing..." : "🔄 Refresh"}
						</button>
					</div>

					{loading.videos ? (
						<div className="loading">Loading videos...</div>
					) : videos.length === 0 ? (
						<div className="no-data">No videos uploaded yet.</div>
					) : (
						<div className="preview-list">
							{videos.map((video) => (
								<div key={video.id} className="preview-item">
									<div className="preview-icon">🎬</div>
									<div className="preview-details">
										<h4>{video.title}</h4>
										<p>
											Date: {video.date} • Duration: {video.duration}
											<br />
											<small>
												File: {video.originalName || video.fileName} • Size:{" "}
												{video.size}
											</small>
											<br />
											<div className="file-actions">
												<a
													href={`http://localhost:5000${video.url}`}
													target="_blank"
													rel="noopener noreferrer"
													className="download-link"
												>
													🎬 Play/Download
												</a>
												<button
													onClick={() =>
														handleDeleteVideo(video.id, video.title)
													}
													className="delete-btn"
												>
													🗑️ Delete
												</button>
											</div>
										</p>
									</div>
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</div>
	);
}

export default AdminPanel;
