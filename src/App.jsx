import React from "react";
import "./App.css";
import Hero from "./Hero.jsx";
import AdminPanel from "./AdminPanel.jsx";
import MagazineGallery from "./MagazineGallery.jsx";
import VideoGallery from "./VideoGallery.jsx";

function App() {
	const [activeSection, setActiveSection] = React.useState("home");

	const handleNavClick = (section) => {
		setActiveSection(section);
	};

	const renderSection = () => {
		switch (activeSection) {
			case "admin":
				return <AdminPanel />;
			case "magazines":
				return <MagazineGallery />;
			case "videos":
				return <VideoGallery />;
			default:
				return <Hero />;
		}
	};

	return (
		<div className="App">
			<nav className="navbar">
				<div className="nav-brand">Newsroom Chronicle</div>
				<div className="nav-links">
					<button
						className={`nav-link ${activeSection === "home" ? "active" : ""}`}
						onClick={() => handleNavClick("home")}
					>
						Home
					</button>
					<button
						className={`nav-link ${
							activeSection === "magazines" ? "active" : ""
						}`}
						onClick={() => handleNavClick("magazines")}
					>
						E-Magazines
					</button>
					<button
						className={`nav-link ${activeSection === "videos" ? "active" : ""}`}
						onClick={() => handleNavClick("videos")}
					>
						Videos
					</button>
					<button
						className={`nav-link ${activeSection === "admin" ? "active" : ""}`}
						onClick={() => handleNavClick("admin")}
					>
						Admin Panel
					</button>
				</div>
			</nav>

			<main className="main-content">{renderSection()}</main>

			<footer className="footer">
				<p>
					© {new Date().getFullYear()} Newsroom Chronicle • Professional
					Journalism Platform
				</p>
				<p>All content is protected under journalistic standards and ethics</p>
			</footer>
		</div>
	);
}

export default App;
