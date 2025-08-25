import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
// Import icons from react-icons
import { FaHistory, FaUserEdit, FaFire, FaStar, FaSpinner } from "react-icons/fa";

// Use this sample data as fallback if API fails
const sampleProducts = [
	{
		id: 1,
		name: "Black Gold Jacket",
		price: "₹2999",
		rating: 4.5,
		likes: 120,
		desc: "Urban Noir - Structured black with gold detail",
		img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=400&auto=format&fit=crop",
		link: "#",
	},
	{
		id: 2,
		name: "Minimal Gold Dress",
		price: "₹2499",
		rating: 4.2,
		likes: 98,
		desc: "Minimal gold accessories",
		img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=400&auto=format&fit=crop",
		link: "#",
	},
	{
		id: 3,
		name: "Runway Blazer",
		price: "₹3499",
		rating: 4.7,
		likes: 145,
		desc: "Statement streetwear inspired jacket",
		img: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=400&auto=format&fit=crop",
		link: "#",
	},
	{
		id: 4,
		name: "Leather Studded Jacket",
		price: "₹4999",
		rating: 4.8,
		likes: 200,
		desc: "Punk inspired leather jacket with studs",
		img: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=400&auto=format&fit=crop",
		link: "#",
	},
	{
		id: 5,
		name: "Classic White Shirt",
		price: "₹1499",
		rating: 4.1,
		likes: 80,
		desc: "Timeless white shirt for all occasions",
		img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=400&auto=format&fit=crop",
		link: "#",
	},
];

const toggles = [
	{ key: "history", color: "#e9963a", icon: <FaHistory /> },
	{ key: "personalize", color: "#98b6ff", icon: <FaUserEdit /> },
	{ key: "trending", color: "#ff3e9e", icon: <FaFire /> },
	{ key: "newstyle", color: "#b9bac4", icon: <FaStar /> },
];

const Result = ({ query, recommendationData, loading, error }) => {
	const [activeToggle, setActiveToggle] = useState(""); // toggle off by default
	const [searchValue, setSearchValue] = useState("");
	const [results, setResults] = useState([]);
	const [recommendations, setRecommendations] = useState(null);
	const navigate = useNavigate();
	const { userId } = useParams();

	// Add shimmer animation CSS
	useEffect(() => {
		const style = document.createElement('style');
		style.textContent = `
			@keyframes shimmer {
				0% {
					background-position: -200% 0;
				}
				100% {
					background-position: 200% 0;
				}
			}
		`;
		document.head.appendChild(style);
		return () => document.head.removeChild(style);
	}, []);
	
	useEffect(() => {
	  console.log('Result component props:', { query, recommendationData, loading, error }); // Debug log
	  
	  // Clear previous results when new query comes
	  if (query !== searchValue) {
	    setResults([]);
	    setRecommendations(null);
	  }
	  
	  // Initialize search value from query
	  if (query) {
	    setSearchValue(query);
	  }
	  
	  // Initialize results from API response
	  if (recommendationData) {
	    console.log('Setting results from recommendationData:', recommendationData); // Debug log
	    
	    if (recommendationData.products && recommendationData.products.length > 0) {
	      setResults(recommendationData.products);
	      console.log('Updated results with', recommendationData.products.length, 'products'); // Debug log
	    } else {
	      console.log('No products found, using sample products'); // Debug log
	      setResults(sampleProducts); // Fallback to sample products
	    }
	    
	    if (recommendationData.recommendations) {
	      setRecommendations(recommendationData.recommendations);
	    }
	  }
	}, [query, recommendationData]); // Remove searchValue dependency to avoid infinite loop
	
	const handleNewSearch = async () => {
		if (!searchValue.trim()) return;
		
		try {
			navigate(`/dripz/${userId}/result?query=${encodeURIComponent(searchValue)}`);
		} catch (error) {
			console.error("Search error:", error);
		}
	};

	return (
		<div
			style={{
				minHeight: "100vh",
				background: "linear-gradient(135deg, #0b0b0e 0%, #1a1a2e 50%, #16213e 100%)",
				display: "flex",
				flexWrap: "wrap",
				justifyContent: "flex-start",
				padding: "20px",
				margin: 0,
				paddingTop: "20px"
			}}
		>
			{/* Left sidebar with toggle buttons */}
			<div
				style={{
					minWidth: "80px",
					maxWidth: "80px",
					background: "#232323",
					borderRadius: "38px",
					boxShadow: "0 8px 28px rgba(0,0,0,.18)",
					padding: "48px 0 48px 0",
					marginTop: "0px",
					marginRight: "32px",
					display: "flex",
					flexDirection: "column",
					gap: "32px",
					alignItems: "center",
					transition: "all .3s cubic-bezier(.68,-0.55,.27,1.55)",
					backdropFilter: "blur(16px)",
					border: "1.5px solid #e0e0e0",
					position: "relative",
					overflow: "hidden",
					height: "fit-content"
				}}
			>
				{toggles.map((t, idx) => (
					<div
						key={t.key}
						onClick={() => {
							if (t.key === "history") navigate(`/dripz/${userId}/chathistory`);
							if (t.key === "personalize") navigate(`/dripz/${userId}/personalstyle`);
						}}
						style={{
							background: activeToggle === t.key ? "#fff" : "#232323",
							width: "42px",
							height: "42px",
							borderRadius: "12px",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							cursor: "pointer",
							transition:
								"all .3s cubic-bezier(.68,-0.55,.27,1.55)",
							transform:
								activeToggle === t.key
									? "scale(1.1) translateX(3px)"
									: "scale(1) translateX(0)",
							fontSize: "1.2rem",
							color: activeToggle === t.key ? t.color : "#999",
						}}
					>
						{t.icon}
					</div>
				))}
			</div>
			{/* Main content area for product cards */}
			<div
				style={{
					background: "rgba(0, 0, 0, 0.4)",
					backdropFilter: "blur(10px)",
					borderRadius: "38px",
					boxShadow: "0 18px 50px rgba(0,0,0,.45)",
					padding: "48px 48px 48px 48px",
					maxWidth: "1100px",
					width: "100%",
					marginTop: "0px",
					position: "relative",
					border: "1px solid rgba(255, 255, 255, 0.1)",
					flex: 1
				}}
			>
				{loading ? (
					<div className="flex flex-col items-center justify-center py-20">
						<FaSpinner className="text-orange-400 text-4xl animate-spin mb-4" />
						<p className="text-white text-xl">Loading your recommendations...</p>
					</div>
				) : error ? (
					<div className="bg-red-900 bg-opacity-20 text-red-400 p-6 rounded-lg text-center">
						<p className="text-xl mb-4">{error}</p>
						<button 
							onClick={() => navigate(`/dripz/${userId}`)}
							className="bg-red-500 text-white px-4 py-2 rounded-lg"
						>
							Try Again
						</button>
					</div>
				) : (
					<>
						{/* Search Bar */}
						<div style={{
							display: "flex",
							alignItems: "center",
							gap: "12px",
							background: "rgba(255,255,255,0.1)",
							borderRadius: "50px",
							padding: "12px 20px",
							marginBottom: "32px",
							backdropFilter: "blur(10px)",
							border: "1px solid rgba(255,255,255,0.2)"
						}}>
							<input
								type="text"
								value={searchValue}
								onChange={(e) => setSearchValue(e.target.value)}
								onKeyPress={(e) => e.key === 'Enter' && handleNewSearch()}
								placeholder="Search for new fashion items..."
								style={{
									flex: 1,
									background: "transparent",
									border: "none",
									outline: "none",
									color: "#fff",
									fontSize: "1rem",
									fontFamily: "Poppins"
								}}
							/>
							<button
								onClick={handleNewSearch}
								style={{
									background: "linear-gradient(45deg, #e9963a, #ff6b35)",
									border: "none",
									borderRadius: "25px",
									padding: "8px 20px",
									color: "#fff",
									fontWeight: "600",
									cursor: "pointer",
									transition: "all 0.3s ease"
								}}
								onMouseEnter={(e) => {
									e.target.style.transform = "scale(1.05)";
									e.target.style.boxShadow = "0 4px 15px rgba(233,150,58,0.4)";
								}}
								onMouseLeave={(e) => {
									e.target.style.transform = "scale(1)";
									e.target.style.boxShadow = "none";
								}}
							>
								Search
							</button>
						</div>

						<h2
							style={{
								fontSize: "2.8rem",
								fontWeight: "bold",
								color: "#e9963a",
								marginBottom: "24px",
							}}
						>
							Results for "{query}"
						</h2>
						
						{/* AI Recommendations Section */}
						{recommendations && (
							<div className="mb-8 p-6 bg-black bg-opacity-30 rounded-2xl">
								<h3 className="text-xl font-semibold text-orange-400 mb-4">Your Personalized Recommendations</h3>
								<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
									{recommendations.top && (
										<div className="p-3 bg-gray-800 bg-opacity-60 rounded-lg">
											<h4 className="text-white font-bold mb-2">Top</h4>
											<p className="text-gray-300">{recommendations.top}</p>
										</div>
									)}
									{recommendations.pants && (
										<div className="p-3 bg-gray-800 bg-opacity-60 rounded-lg">
											<h4 className="text-white font-bold mb-2">Pants</h4>
											<p className="text-gray-300">{recommendations.pants}</p>
										</div>
									)}
									{recommendations.footwear && (
										<div className="p-3 bg-gray-800 bg-opacity-60 rounded-lg">
											<h4 className="text-white font-bold mb-2">Footwear</h4>
											<p className="text-gray-300">{recommendations.footwear}</p>
										</div>
									)}
									{recommendations.accessories && (
										<div className="p-3 bg-gray-800 bg-opacity-60 rounded-lg">
											<h4 className="text-white font-bold mb-2">Accessories</h4>
											<p className="text-gray-300">{recommendations.accessories}</p>
										</div>
									)}
								</div>
							</div>
						)}
						
						<h2
							style={{
								fontSize: "2rem",
								fontWeight: "bold",
								color: "#e9963a",
								marginBottom: "24px",
							}}
						>
							Products
						</h2>

						{/* Product cards */}
						<div
							style={{
								display: "grid",
								gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
								gap: "32px",
								marginBottom: "32px",
								padding: "0 16px"
							}}
						>
							{results.map((prod) => (
								<a
									key={prod.id}
									href={prod.link}
									target="_blank"
									rel="noopener noreferrer"
									style={{
										background: "linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 100%)",
										borderRadius: "20px",
										overflow: "hidden",
										transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
										cursor: "pointer",
										textDecoration: "none",
										display: "block",
										border: "1px solid rgba(255, 255, 255, 0.15)",
										boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
										backdropFilter: "blur(10px)",
										position: "relative"
									}}
									className="hover:transform hover:scale-[1.05] hover:shadow-2xl"
									onMouseEnter={(e) => {
										e.target.style.transform = "translateY(-8px) scale(1.02)";
										e.target.style.boxShadow = "0 20px 60px rgba(233,150,58,0.4)";
										e.target.style.borderColor = "rgba(233,150,58,0.6)";
									}}
									onMouseLeave={(e) => {
										e.target.style.transform = "translateY(0) scale(1)";
										e.target.style.boxShadow = "0 8px 32px rgba(0,0,0,0.25)";
										e.target.style.borderColor = "rgba(255,255,255,0.15)";
									}}
								>
									{/* Loading shimmer effect */}
									<div 
										style={{
											position: 'absolute',
											top: 0,
											left: 0,
											width: '100%',
											height: '240px',
											background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
											backgroundSize: '200% 100%',
											animation: 'shimmer 1.5s infinite',
											borderRadius: '20px 20px 0 0',
											zIndex: 1
										}}
									/>
									<img
										src={prod.img}
										alt={prod.name}
										loading="lazy"
										onError={(e) => {
											// Sequential fallback system for better image loading
											const fallbacks = [
												"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop&crop=center",
												"https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400&h=400&fit=crop&crop=center",
												"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop&crop=center",
												"https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop&crop=center",
												"https://via.placeholder.com/400x400/1a1a2e/e9963a?text=Fashion+Item"
											];
											
											const currentFallback = parseInt(e.target.dataset.fallbackIndex || 0);
											if (currentFallback < fallbacks.length - 1) {
												e.target.dataset.fallbackIndex = currentFallback + 1;
												e.target.src = fallbacks[currentFallback];
											} else {
												// Final fallback - create attractive placeholder
												e.target.style.display = 'none';
												if (!e.target.parentNode.querySelector('.custom-placeholder')) {
													const placeholder = document.createElement('div');
													placeholder.className = 'custom-placeholder';
													placeholder.style.cssText = `
														position: absolute;
														top: 0;
														left: 0;
														width: 100%;
														height: 240px;
														background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
														display: flex;
														flex-direction: column;
														align-items: center;
														justify-content: center;
														color: white;
														font-size: 16px;
														font-weight: 600;
														text-align: center;
														padding: 20px;
														z-index: 3;
														border-radius: 20px 20px 0 0;
													`;
													placeholder.innerHTML = `
														<div style="font-size: 48px; margin-bottom: 10px;">👗</div>
														<div>Fashion Item</div>
														<div style="color: rgba(255,255,255,0.8); font-size: 12px; margin-top: 5px; max-width: 200px; overflow: hidden; text-overflow: ellipsis;">${prod.name}</div>
													`;
													e.target.parentNode.appendChild(placeholder);
												}
											}
										}}
										onLoad={(e) => {
											// Image loaded successfully
											e.target.style.opacity = "1";
											e.target.style.zIndex = "2";
											
											// Hide shimmer loader
											const shimmer = e.target.previousElementSibling;
											if (shimmer && shimmer.style.animation.includes('shimmer')) {
												shimmer.style.opacity = '0';
												setTimeout(() => {
													if (shimmer.parentNode) {
														shimmer.style.display = 'none';
													}
												}, 300);
											}
										}}
										style={{
											position: 'relative',
											width: "100%",
											height: "240px",
											objectFit: "cover",
											borderRadius: "20px 20px 0 0",
											opacity: "0",
											transition: "opacity 0.5s ease-in-out",
											zIndex: 1
										}}
									/>
									<div style={{ padding: "24px" }}>
										<h3
											style={{
												color: "#e9963a",
												fontWeight: 700,
												fontSize: "1.4rem",
												marginBottom: "12px",
												lineHeight: "1.3",
												letterSpacing: "0.5px"
											}}
										>
											{prod.name}
										</h3>
										<p
											style={{
												color: "#d1d5db",
												fontSize: "1rem",
												marginBottom: "16px",
												lineHeight: "1.5",
												opacity: 0.9
											}}
										>
											{prod.desc}
										</p>
										<div
											style={{
												display: "flex",
												alignItems: "center",
												justifyContent: "space-between",
												marginTop: "15px",
											}}
										>
											<span
												style={{
													color: "#fff",
													fontWeight: 700,
													fontSize: "1.2rem",
												}}
											>
												{prod.price}
											</span>
											<div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
												<span style={{ color: "#ffd700", fontSize: "1rem" }}>
													<FaStar />
												</span>
												<span style={{ color: "#fff", fontSize: "0.9rem" }}>
													{prod.rating} ({prod.likes})
												</span>
											</div>
										</div>
										<div
											style={{
												marginTop: "12px",
												padding: "8px 16px",
												background: "rgba(233, 150, 58, 0.1)",
												borderRadius: "12px",
												textAlign: "center",
												border: "1px solid rgba(233, 150, 58, 0.3)",
											}}
										>
											<span style={{ color: "#e9963a", fontSize: "0.9rem", fontWeight: 600 }}>
												Click to Buy
											</span>
										</div>
									</div>
								</a>
							))}
						</div>

						{/* Search box at bottom */}
						<div style={{ marginTop: "40px" }}>
							<form
								onSubmit={(e) => {
									e.preventDefault();
									handleNewSearch();
								}}
							>
								<div
									style={{
										display: "flex",
										alignItems: "center",
										background: "rgba(0,0,0,0.2)",
										borderRadius: "50px",
										padding: "6px 8px 6px 24px",
										gap: "8px",
									}}
								>
									<input
										type="text"
										placeholder="Search for new fashion recommendations..."
										value={searchValue}
										onChange={(e) => setSearchValue(e.target.value)}
										style={{
											background: "transparent",
											border: "none",
											outline: "none",
											color: "#fff",
											fontSize: "1rem",
											width: "100%",
										}}
									/>
									<button
										type="submit"
										style={{
											background: "#e9963a",
											color: "#000",
											fontWeight: 700,
											borderRadius: "50px",
											padding: "12px 22px",
											cursor: "pointer",
											border: "none",
											fontSize: "1rem",
										}}
									>
										Search
									</button>
								</div>
							</form>
						</div>
					</>
				)}
			</div>
		</div>
	);
};

export default Result;