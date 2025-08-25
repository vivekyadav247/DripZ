import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { updateStylePreference, getStylePreference } from "../api";

const bodyTypes = ["Slim", "Athletic", "Average", "Curvy", "Plus Size"];
const skinColors = ["Fair", "Medium", "Olive", "Brown", "Dark"];
const colorPreferences = ["Black", "White", "Blue", "Red", "Green", "Yellow", "Pink", "Gold", "Silver"];
const shirtSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const waistSizes = ["28", "30", "32", "34", "36", "38", "40+"];
const shoeSizes = ["5", "6", "7", "8", "9", "10", "11+"];

export default function PersonalizeStyle() {
  const navigate = useNavigate();
  const { userId } = useParams();
  const [form, setForm] = useState({
    height: "",
    bodyType: "",
    skinColor: "",
    shoeSize: "",
    colorPreference: [],
    waistSize: "",
    shirtSize: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [loadingData, setLoadingData] = useState(true);

  // Fetch existing style preferences when component mounts
  useEffect(() => {
    async function fetchStylePreferences() {
      try {
        const response = await getStylePreference();
        if (response.data) {
          setForm(response.data);
        }
      } catch (err) {
        console.error("Error fetching style preferences:", err);
      } finally {
        setLoadingData(false);
      }
    }

    fetchStylePreferences();
  }, []);

  const handleChange = e => {
    const { name, value } = e.target;
    
    if (name === "colorPreference") {
      // Handle multiple select for color preferences
      const updatedColors = form.colorPreference.includes(value)
        ? form.colorPreference.filter(color => color !== value)
        : [...form.colorPreference, value];
      
      setForm({ ...form, colorPreference: updatedColors });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setError("");
      
      await updateStylePreference(form);
      
      // Navigate to user dashboard
      navigate(`/dripz/${userId}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update style preferences");
      console.error("Error updating style preferences:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loadingData) {
    return <div className="text-white text-center pt-20">Loading your style preferences...</div>;
  }

  return (
    <section className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-black bg-opacity-80 backdrop-blur-md rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-orange-400 mb-6">Personalize Your Style</h2>
        {error && <div className="bg-red-500 bg-opacity-20 text-red-500 p-3 rounded mb-4">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Height */}
            <div>
              <label className="block text-white mb-2">Height (cm)</label>
              <input
                type="number"
                name="height"
                value={form.height}
                onChange={handleChange}
                className="bg-gray-900 border border-gray-800 rounded p-3 w-full text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            {/* Body Type */}
            <div>
              <label className="block text-white mb-2">Body Type</label>
              <select
                name="bodyType"
                value={form.bodyType}
                onChange={handleChange}
                className="bg-gray-900 border border-gray-800 rounded p-3 w-full text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option value="">Select Body Type</option>
                {bodyTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Skin Color */}
            <div>
              <label className="block text-white mb-2">Skin Tone</label>
              <select
                name="skinColor"
                value={form.skinColor}
                onChange={handleChange}
                className="bg-gray-900 border border-gray-800 rounded p-3 w-full text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option value="">Select Skin Tone</option>
                {skinColors.map(color => (
                  <option key={color} value={color}>{color}</option>
                ))}
              </select>
            </div>

            {/* Color Preferences */}
            <div>
              <label className="block text-white mb-2">Color Preferences</label>
              <div className="grid grid-cols-3 gap-2">
                {colorPreferences.map(color => (
                  <label key={color} className="inline-flex items-center">
                    <input
                      type="checkbox"
                      name="colorPreference"
                      value={color}
                      checked={form.colorPreference.includes(color)}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    <span className="text-white">{color}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Shirt Size */}
            <div>
              <label className="block text-white mb-2">Shirt Size</label>
              <select
                name="shirtSize"
                value={form.shirtSize}
                onChange={handleChange}
                className="bg-gray-900 border border-gray-800 rounded p-3 w-full text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option value="">Select Shirt Size</option>
                {shirtSizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            {/* Waist Size */}
            <div>
              <label className="block text-white mb-2">Waist Size</label>
              <select
                name="waistSize"
                value={form.waistSize}
                onChange={handleChange}
                className="bg-gray-900 border border-gray-800 rounded p-3 w-full text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option value="">Select Waist Size</option>
                {waistSizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>

            {/* Shoe Size */}
            <div>
              <label className="block text-white mb-2">Shoe Size</label>
              <select
                name="shoeSize"
                value={form.shoeSize}
                onChange={handleChange}
                className="bg-gray-900 border border-gray-800 rounded p-3 w-full text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <option value="">Select Shoe Size</option>
                {shoeSizes.map(size => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-orange-400 to-orange-600 text-white font-bold py-3 px-6 rounded transition hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-orange-300"
            >
              {loading ? "Saving..." : "Save Preferences"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
