import React, { useState } from "react";
import "./VideoGallery.css";

function VideoGallery() {
	const [playingVideo, setPlayingVideo] = useState(null);

	const videos = [
		{
			id: 1,
			title: "Tech Ethics Documentary",
			duration: "45:30",
			date: "March 12, 2024",
			category: "Technology",
			views: "15.2K",
			description:
				"An in-depth look at ethical considerations in modern technology development.",
		},
		{
			id: 2,
			title: "Urban Development Series",
			duration: "28:15",
			date: "March 8, 2024",
			category: "Infrastructure",
			views: "8.7K",
			description:
				"Exploring innovative approaches to sustainable urban planning.",
		},
		{
			id: 3,
			title: "Climate Change Report",
			duration: "32:45",
			date: "February 28, 2024",
			category: "Environment",
			views: "12.4K",
			description:
				"Documenting the effects of climate change across different regions.",
		},
		{
			id: 4,
			title: "Political Analysis Roundtable",
			duration: "56:20",
			date: "February 15, 2024",
			category: "Politics",
			views: "9.3K",
			description:
				"Expert discussion on current political landscapes and future predictions.",
		},
		{
			id: 5,
			title: "Cultural Heritage Preservation",
			duration: "38:10",
			date: "January 30, 2024",
			category: "Culture",
			views: "6.8K",
			description: "Efforts to preserve cultural heritage in the digital age.",
		},
		{
			id: 6,
			title: "Healthcare Innovations",
			duration: "41:55",
			date: "January 18, 2024",
			category: "Health",
			views: "11.1K",
			description: "Breakthrough technologies and methodologies in healthcare.",
		},
	];

	const categories = [
		"All",
		"Technology",
		"Infrastructure",
		"Environment",
		"Politics",
		"Culture",
		"Health",
	];
	const [selectedCategory, setSelectedCategory] = useState("All");

	const filteredVideos =
		selectedCategory === "All"
			? videos
			: videos.filter((video) => video.category === selectedCategory);

	const handlePlay = (videoId) => {
		if (playingVideo === videoId) {
			setPlayingVideo(null);
		} else {
			setPlayingVideo(videoId);
			alert(`Playing video ${videoId} - Backend would stream video here`);
		}
	};

	const handleWatchLater = (videoTitle) => {
		alert(`Added "${videoTitle}" to Watch Later list`);
	};

	return (
		<div className="video-gallery">
			<h1 className="section-title">Video Documentaries</h1>

			<div className="video-header">
				<div className="category-tabs">
					{categories.map((category) => (
						<button
							key={category}
							className={`category-tab ${
								selectedCategory === category ? "active" : ""
							}`}
							onClick={() => setSelectedCategory(category)}
						>
							{category}
						</button>
					))}
				</div>

				<div className="sort-options">
					<select onChange={(e) => console.log("Sort by:", e.target.value)}>
						<option value="newest">Newest First</option>
						<option value="oldest">Oldest First</option>
						<option value="popular">Most Viewed</option>
						<option value="duration">Duration</option>
					</select>
				</div>
			</div>

			<div className="video-grid">
				{filteredVideos.map((video) => (
					<div key={video.id} className="video-card">
						<div
							className="video-thumbnail"
							onClick={() => handlePlay(video.id)}
						>
							<div className="thumbnail-placeholder">
								<div className="play-overlay">
									<div className="play-button">
										{playingVideo === video.id ? "⏸️" : "▶️"}
									</div>
								</div>
								<div className="video-duration">{video.duration}</div>
							</div>
						</div>

						<div className="video-info">
							<div className="video-header-info">
								<h3>{video.title}</h3>
								<span className="video-category">{video.category}</span>
							</div>

							<div className="video-stats">
								<span className="stat">
									<span className="stat-icon">📅</span>
									{video.date}
								</span>
								<span className="stat">
									<span className="stat-icon">👁️</span>
									{video.views} views
								</span>
								<span className="stat">
									<span className="stat-icon">⏱️</span>
									{video.duration}
								</span>
							</div>

							<p className="video-description">{video.description}</p>

							<div className="video-actions">
								<button
									className={`play-btn ${
										playingVideo === video.id ? "playing" : ""
									}`}
									onClick={() => handlePlay(video.id)}
								>
									{playingVideo === video.id ? "Pause" : "Play Now"}
								</button>
								<button
									className="watch-later-btn"
									onClick={() => handleWatchLater(video.title)}
								>
									Watch Later
								</button>
								<button className="share-btn">Share</button>
							</div>
						</div>
					</div>
				))}
			</div>

			{filteredVideos.length === 0 && (
				<div className="no-videos">
					<div className="no-videos-icon">🎬</div>
					<h3>No videos available in this category</h3>
					<p>New content is being prepared. Check back soon!</p>
				</div>
			)}

			<div className="featured-playlist">
				<h2>Featured Playlists</h2>
				<div className="playlist-grid">
					<div className="playlist-card">
						<div className="playlist-icon">📚</div>
						<h4>Investigative Series</h4>
						<p>12 videos • Updated weekly</p>
					</div>
					<div className="playlist-card">
						<div className="playlist-icon">🌍</div>
						<h4>Global Reports</h4>
						<p>8 videos • International coverage</p>
					</div>
					<div className="playlist-card">
						<div className="playlist-icon">💡</div>
						<h4>Expert Interviews</h4>
						<p>15 videos • Industry leaders</p>
					</div>
				</div>
			</div>
		</div>
	);
}

export default VideoGallery;
