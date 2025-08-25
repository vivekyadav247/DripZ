import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import Result from "./result";
import { getRecommendation, getRecommendationById } from "../api";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function ResultsPage() {
  const { userId, chatId } = useParams();
  const query = useQuery().get("query") || "";
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [recommendation, setRecommendation] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError("");
        setRecommendation(null); // Clear previous recommendation
        
        let response;
        
        if (chatId) {
          // If chatId exists, fetch the specific recommendation from history
          response = await getRecommendationById(chatId);
        } else if (query) {
          // If query exists, generate a new recommendation
          const savedQuery = query || sessionStorage.getItem('lastQuery');
          console.log('Making API call for query:', savedQuery); // Debug log
          response = await getRecommendation(savedQuery);
        }
        
        console.log('API Response:', response); // Debug log
        
        if (response && response.data) {
          // Check if response has nested data structure
          const data = response.data.data || response.data;
          setRecommendation(data);
          console.log('Setting recommendation:', data); // Debug log
          
          // Force re-render by updating key
          if (data.products) {
            data.products.forEach((product, index) => {
              product.key = `${query}-${index}-${Date.now()}`;
            });
          }
        }
      } catch (err) {
        console.error("Error fetching recommendation:", err);
        setError("Failed to load recommendations. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    // Only fetch if we have a query
    if (query || chatId) {
      fetchData();
    }
  }, [chatId, query]); // This should trigger on every query change

  return (
    <Result 
      query={query} 
      recommendationData={recommendation} 
      loading={loading} 
      error={error}
    />
  );
}
