import React from "react";
import "./Hero.css";

function Hero() {
	return (
		<div className="hero-section">
			<div className="hero-content">
				<h1 className="hero-title">Newsroom Chronicle</h1>
				<p className="hero-subtitle">Where Journalism Meets Excellence</p>

				<div className="hero-stats">
					<div className="stat-item">
						<div className="stat-number">150+</div>
						<div className="stat-label">Investigative Reports</div>
					</div>
					<div className="stat-item">
						<div className="stat-number">45</div>
						<div className="stat-label">E-Magazine Editions</div>
					</div>
					<div className="stat-item">
						<div className="stat-number">200+</div>
						<div className="stat-label">Video Documentaries</div>
					</div>
				</div>

				<div className="hero-description">
					<p>
						Welcome to the premier platform for modern journalism. We combine
						traditional journalistic integrity with cutting-edge digital
						presentation to bring you the most compelling stories of our time.
					</p>
					<p>
						Explore our collection of e-magazines and video documentaries, each
						crafted with meticulous attention to detail and unwavering
						commitment to truth.
					</p>
				</div>

				<div className="featured-content">
					<h2 className="featured-title">Featured This Week</h2>
					<div className="featured-grid">
						<div className="featured-item">
							<div className="featured-image featured-magazine"></div>
							<div className="featured-info">
								<h3>Global Climate Report</h3>
								<p>Special edition covering COP28 outcomes</p>
							</div>
						</div>
						<div className="featured-item">
							<div className="featured-image featured-video"></div>
							<div className="featured-info">
								<h3>Tech Ethics Exposé</h3>
								<p>Documentary on AI accountability</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Hero;
