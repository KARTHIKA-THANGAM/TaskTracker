
import React from 'react';
import './InsightsPanel.css';

export default function InsightsPanel({ insights }) {
  if (!insights) return <div>Loading insights...</div>;
  return (
    <div className="insights-panel">
      <h3>Insights</h3>
      <p>{insights.summary_text}</p>
    </div>
  );
}
