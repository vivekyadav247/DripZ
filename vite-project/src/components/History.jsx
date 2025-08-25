import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRecommendationHistory } from '../api';
import { useAuth } from '../context/AuthContext';

const History = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await getRecommendationHistory();
        console.log('History response:', response); // Debug log
        
        // Handle nested data structure
        const historyData = response.data.data || response.data;
        setHistory(Array.isArray(historyData) ? historyData : []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching history:', error);
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 text-white p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Loading history...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Your Fashion Recommendation History</h1>
        
        {history.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-xl">You haven't requested any recommendations yet.</p>
            <Link to={`/dripz/${user?._id}`} className="mt-4 inline-block px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
              Get Recommendations
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {history.map((item) => (
              <div key={item._id} className="bg-slate-800 rounded-lg p-4 shadow-md hover:bg-slate-700 transition">
                <Link to={`/dripz/${user?._id}/chathistory/${item._id}`} className="block">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold">{item.userQuery.substring(0, 50)}...</h2>
                    <span className="text-sm text-gray-400">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-300 mt-2">
                    {item.recommendations?.top?.substring(0, 100) || 'Fashion recommendation'}...
                  </p>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
