import React from 'react';
import { motion } from 'framer-motion';
import { useLocation, Navigate } from 'react-router-dom';

const Results = () => {
  const location = useLocation();
  const data = location.state?.predictionData;

  if (!data) {
    return <Navigate to="/prediction" replace />;
  }

  const BASE_URL = 'http://localhost:8000';
  const analytics = data.analytics || {};
  const riskLevel = analytics.risk || data.risk || 'Low';
  const riskScore = analytics.risk_score ?? data.risk_score ?? 0;

  const getImageUrl = (path) => path ? `${BASE_URL}${path}` : '';

  const downloadFile = (url, filename) => {
    fetch(url)
      .then(response => response.blob())
      .then(blob => {
        const blobUrl = window.URL.createObjectURL(new Blob([blob]));
        const link = document.createElement('a');
        link.href = blobUrl;
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
      })
      .catch(err => console.error("Download failed", err));
  };

  const imagePaths = {
    current_fire_mask: data.current_fire_mask,
    predicted_future_fire: data.predicted_future_fire,
    future_fire_overlay: data.future_fire_overlay,
    fire_probability_heatmap: data.fire_probability_heatmap,
    difference_map: data.difference_map,
    fire_boundary: data.fire_boundary,
    fire_direction: data.fire_direction,
    risk_dashboard: data.risk_dashboard,
  };

  return (
    <div className="max-w-6xl mx-auto h-full flex flex-col pb-10">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Analysis Results</h1>
          <p className="text-slate-400">Review predictions and AI forecasting metrics.</p>
        </div>
        <button 
          onClick={() => downloadFile(getImageUrl('/outputs/prediction_results.csv'), 'prediction_results.csv')}
          className="btn-secondary flex items-center space-x-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          <span>Download CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-4 flex flex-col">
            <h3 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Current Fire Mask</h3>
            <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700/50 flex items-center justify-center min-h-[200px] overflow-hidden">
              <img src={getImageUrl(imagePaths.current_fire_mask)} alt="Current Fire Mask" className="w-full h-full object-contain" onError={(e) => e.target.style.display = 'none'} />
            </div>
          </div>

          <div className="glass-panel p-4 flex flex-col border-orange-500/20">
            <h3 className="text-sm font-semibold text-orange-400 mb-3 uppercase tracking-wider">Predicted Future Fire</h3>
            <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700/50 flex items-center justify-center min-h-[200px] overflow-hidden">
              <img src={getImageUrl(imagePaths.predicted_future_fire)} alt="Predicted Future Fire" className="w-full h-full object-contain" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <button onClick={() => downloadFile(getImageUrl(imagePaths.predicted_future_fire), 'predicted_future_fire.png')} className="mt-2 text-xs text-blue-400 hover:text-blue-300 flex justify-end">Download</button>
          </div>

          <div className="glass-panel p-4 flex flex-col">
            <h3 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Future Overlay</h3>
            <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700/50 flex items-center justify-center min-h-[200px] overflow-hidden">
              <img src={getImageUrl(imagePaths.future_fire_overlay)} alt="Overlay" className="w-full h-full object-contain" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <button onClick={() => downloadFile(getImageUrl(imagePaths.future_fire_overlay), 'future_fire_overlay.png')} className="mt-2 text-xs text-blue-400 hover:text-blue-300 flex justify-end">Download</button>
          </div>

          <div className="glass-panel p-4 flex flex-col">
            <h3 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Probability Heatmap</h3>
            <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700/50 flex items-center justify-center min-h-[200px] overflow-hidden">
              <img src={getImageUrl(imagePaths.fire_probability_heatmap)} alt="Heatmap" className="w-full h-full object-contain" onError={(e) => e.target.style.display = 'none'} />
            </div>
            <button onClick={() => downloadFile(getImageUrl(imagePaths.fire_probability_heatmap), 'fire_probability_heatmap.png')} className="mt-2 text-xs text-blue-400 hover:text-blue-300 flex justify-end">Download</button>
          </div>

          <div className="glass-panel p-4 flex flex-col md:col-span-2">
            <h3 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Difference Map</h3>
            <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700/50 flex items-center justify-center min-h-[250px] overflow-hidden">
              <img src={getImageUrl(imagePaths.difference_map)} alt="Difference Map" className="w-full h-full object-contain" onError={(e) => e.target.style.display = 'none'} />
            </div>
          </div>

          <div className="glass-panel p-4 flex flex-col">
            <h3 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Fire Boundary</h3>
            <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700/50 flex items-center justify-center min-h-[200px] overflow-hidden">
              <img src={getImageUrl(imagePaths.fire_boundary)} alt="Fire Boundary" className="w-full h-full object-contain" onError={(e) => e.target.style.display = 'none'} />
            </div>
          </div>

          <div className="glass-panel p-4 flex flex-col">
            <h3 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Fire Direction</h3>
            <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700/50 flex items-center justify-center min-h-[200px] overflow-hidden">
              <img src={getImageUrl(imagePaths.fire_direction)} alt="Fire Direction" className="w-full h-full object-contain" onError={(e) => e.target.style.display = 'none'} />
            </div>
          </div>

          <div className="glass-panel p-4 flex flex-col md:col-span-2">
            <h3 className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Risk Dashboard Output</h3>
            <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700/50 flex items-center justify-center min-h-[250px] overflow-hidden">
              <img src={getImageUrl(imagePaths.risk_dashboard)} alt="Risk Dashboard" className="w-full h-full object-contain" onError={(e) => e.target.style.display = 'none'} />
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 h-fit">
          <h3 className="text-lg font-bold text-white mb-6">Fire Analytics</h3>

          <div className="space-y-6">
            <div className={`p-4 rounded-xl border ${riskLevel === 'High' ? 'bg-red-500/10 border-red-500/20' : riskLevel === 'Medium' ? 'bg-orange-500/10 border-orange-500/20' : 'bg-green-500/10 border-green-500/20'}`}>
              <p className={`text-sm font-medium mb-1 ${riskLevel === 'High' ? 'text-red-400' : riskLevel === 'Medium' ? 'text-orange-400' : 'text-green-400'}`}>Risk Category</p>
              <div className="flex items-end space-x-2">
                <span className="text-3xl font-bold text-white uppercase">{riskLevel}</span>
                <span className="text-sm text-slate-400 mb-1">Score: {riskScore ? Number(riskScore).toFixed(1) : '--'}/100</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-400 uppercase">Current Area</p>
                <p className="text-lg font-semibold text-slate-200">{analytics.current_fire_area ?? 0} px</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase">Future Area</p>
                <p className="text-lg font-semibold text-orange-400">{analytics.future_fire_area ?? 0} px</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase">Growth</p>
                <p className="text-lg font-semibold text-slate-200">{analytics.growth_percentage !== undefined ? `${Number(analytics.growth_percentage).toFixed(2)} %` : '--'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase">Spread Speed</p>
                <p className="text-lg font-semibold text-slate-200">{analytics.spread_speed !== undefined ? `${Number(analytics.spread_speed).toFixed(2)} px/t` : '--'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase">Spread Distance</p>
                <p className="text-lg font-semibold text-slate-200">{analytics.spread_distance !== undefined ? `${Number(analytics.spread_distance).toFixed(2)} px` : '--'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase">Direction</p>
                <p className="text-lg font-semibold text-slate-200">{analytics.spread_direction !== undefined ? `${Number(analytics.spread_direction).toFixed(1)} °` : '--'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase">Confidence</p>
                <p className="text-lg font-semibold text-blue-400">{analytics.confidence !== undefined ? `${(Number(analytics.confidence) * 100).toFixed(1)} %` : '--'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
