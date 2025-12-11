import React from "react";
import "./MagazineGallery.css";

function MagazineGallery() {
	const magazines = [
		{
			id: 1,
			title: "Global Climate Report",
			date: "March 2024",
			category: "Environment",
			pages: 48,
		},
		{
			id: 2,
			title: "Economic Outlook 2024",
			date: "February 2024",
			category: "Finance",
			pages: 52,
		},
		{
			id: 3,
			title: "Political Analysis Q1",
			date: "January 2024",
			category: "Politics",
			pages: 42,
		},
		{
			id: 4,
			title: "Tech Innovation Review",
			date: "December 2023",
			category: "Technology",
			pages: 56,
		},
		{
			id: 5,
			title: "Cultural Heritage Special",
			date: "November 2023",
			category: "Culture",
			pages: 44,
		},
		{
			id: 6,
			title: "Healthcare Advancements",
			date: "October 2023",
			category: "Health",
			pages: 50,
		},
		{
			id: 7,
			title: "Education Reform Study",
			date: "September 2023",
			category: "Education",
			pages: 46,
		},
		{
			id: 8,
			title: "Urban Development Series",
			date: "August 2023",
			category: "Infrastructure",
			pages: 54,
		},
	];

	const categories = [
		"All",
		"Environment",
		"Finance",
		"Politics",
		"Technology",
		"Culture",
		"Health",
		"Education",
		"Infrastructure",
	];
	const [selectedCategory, setSelectedCategory] = React.useState("All");

	const filteredMagazines =
		selectedCategory === "All"
			? magazines
			: magazines.filter((mag) => mag.category === selectedCategory);

	const handlePreview = (magazineId) => {
		alert(
			`Opening preview for magazine ID: ${magazineId}\n(Backend integration would load PDF/image here)`
		);
	};

	return (
		<div className="magazine-gallery">
			<h1 className="section-title">E-Magazine Archive</h1>

			<div className="gallery-controls">
				<div className="category-filter">
					{categories.map((category) => (
						<button
							key={category}
							className={`category-btn ${
								selectedCategory === category ? "active" : ""
							}`}
							onClick={() => setSelectedCategory(category)}
						>
							{category}
						</button>
					))}
				</div>

				<div className="search-box">
					<input
						type="text"
						placeholder="Search magazines..."
						onChange={(e) => console.log("Search:", e.target.value)}
					/>
					<span className="search-icon">🔍</span>
				</div>
			</div>

			<div className="gallery-grid">
				{filteredMagazines.map((magazine) => (
					<div key={magazine.id} className="magazine-card">
						<div className="magazine-cover">
							<div className="cover-placeholder">
								<span className="cover-icon">📰</span>
								<div className="cover-overlay">
									<button
										className="preview-btn"
										onClick={() => handlePreview(magazine.id)}
									>
										Preview
									</button>
								</div>
							</div>
							<div className="magazine-badge">{magazine.category}</div>
						</div>

						<div className="magazine-info">
							<h3>{magazine.title}</h3>
							<div className="magazine-meta">
								<span className="meta-item">
									<span className="meta-icon">📅</span>
									{magazine.date}
								</span>
								<span className="meta-item">
									<span className="meta-icon">📄</span>
									{magazine.pages} pages
								</span>
							</div>
							<p className="magazine-desc">
								An in-depth analysis and comprehensive coverage of current
								events and critical issues in the{" "}
								{magazine.category.toLowerCase()} sector.
							</p>

							<div className="magazine-actions">
								<button
									className="action-btn primary"
									onClick={() => handlePreview(magazine.id)}
								>
									Read Online
								</button>
								<button className="action-btn secondary">Download PDF</button>
							</div>
						</div>
					</div>
				))}
			</div>

			{filteredMagazines.length === 0 && (
				<div className="no-results">
					<div className="no-results-icon">📰</div>
					<h3>No magazines found in this category</h3>
					<p>
						Try selecting a different category or check back soon for new
						uploads.
					</p>
				</div>
			)}
		</div>
	);
}

export default MagazineGallery;
