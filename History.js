// History.jsx
import React, { useState, useEffect } from 'react';
import { getScanHistory, clearScanHistory } from '../utils/scanHistory';

const History = () => {
  const [scans, setScans] = useState([]);
  const [filter, setFilter] = useState('all'); // all, student, text

  useEffect(() => {
    loadScans();
  }, []);

  const loadScans = () => {
    const history = getScanHistory();
    setScans(history);
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all scan history?')) {
      clearScanHistory();
      setScans([]);
    }
  };

  const filteredScans = scans.filter(scan => {
    if (filter === 'all') return true;
    return scan.type === filter;
  });

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-8 text-white">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Scan History</h1>
        <div className="flex items-center gap-4">
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Scans</option>
            <option value="student">Student Scans</option>
            <option value="text">Text Scans</option>
          </select>
          <button 
            onClick={handleClearHistory}
            className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition-colors"
          >
            Clear History
          </button>
        </div>
      </div>

      {filteredScans.length === 0 ? (
        <div className="text-center py-12 text-blue-200">
          <svg className="h-16 w-16 mx-auto mb-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p>No scan history found</p>
          <p className="text-sm mt-2">Scan some QR codes to see them here</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {filteredScans.map((scan) => (
              <div key={scan.id} className="bg-gray-900/50 rounded-xl p-4">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      scan.type === 'student' 
                        ? 'bg-green-900/50 text-green-400' 
                        : 'bg-blue-900/50 text-blue-400'
                    }`}>
                      {scan.type === 'student' ? 'Student' : 'Text'}
                    </span>
                    <span className="ml-2 text-sm text-gray-400">
                      {formatTimestamp(scan.timestamp)}
                    </span>
                  </div>
                </div>
                
                {scan.type === 'student' ? (
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-400">ID:</span> {scan.data.studentId}
                    </div>
                    <div>
                      <span className="text-gray-400">Name:</span> {scan.data.name}
                    </div>
                    <div>
                      <span className="text-gray-400">Department:</span> {scan.data.department}
                    </div>
                    <div>
                      <span className="text-gray-400">Class:</span> {scan.data.className}
                    </div>
                    <div>
                      <span className="text-gray-400">Phone:</span> {scan.data.phone}
                    </div>
                    {scan.data.altPhone && (
                      <div>
                        <span className="text-gray-400">Alt Phone:</span> {scan.data.altPhone}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="bg-black/30 p-3 rounded-lg">
                    <p className="break-words">{scan.data}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default History;