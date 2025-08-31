import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { getScanHistory } from '../utils/scanHistory';

const Saved = () => {
  const [savedCodes, setSavedCodes] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadSavedCodes();
  }, []);

  const loadSavedCodes = () => {
    const history = getScanHistory();
    // Filter to only include student QR codes
    const studentCodes = history.filter(scan => scan.type === 'student');
    setSavedCodes(studentCodes);
  };

  const downloadQR = (scan, format = 'svg') => {
    if (format === 'svg') {
      const svg = document.getElementById(`qrcode-${scan.id}`);
      if (!svg) return;
      
      const svgData = new XMLSerializer().serializeToString(svg);
      const blob = new Blob([svgData], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      
      const downloadLink = document.createElement('a');
      downloadLink.href = url;
      downloadLink.download = `student_${scan.data.studentId}_qrcode.svg`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-8 text-white">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Saved QR Codes</h1>
        <button 
          onClick={loadSavedCodes}
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
        >
          Refresh
        </button>
      </div>

      {savedCodes.length === 0 ? (
        <div className="text-center py-12 text-blue-200">
          <svg className="h-16 w-16 mx-auto mb-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p>No saved QR codes found</p>
          <p className="text-sm mt-2">Scan some student QR codes to see them here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedCodes.map((scan) => (
            <div key={scan.id} className="bg-gray-900/50 rounded-xl p-6">
              <div className="text-center mb-4">
                <div className="bg-white p-2 rounded-lg inline-block">
                  <QRCodeSVG
                    id={`qrcode-${scan.id}`}
                    value={scan.rawData}
                    size={180}
                    level="H"
                    includeMargin
                  />
                </div>
              </div>
              
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-center mb-2">{scan.data.name}</h3>
                <div className="space-y-1 text-sm">
                  <p><span className="text-gray-400">ID:</span> {scan.data.studentId}</p>
                  <p><span className="text-gray-400">Department:</span> {scan.data.department}</p>
                  <p><span className="text-gray-400">Class:</span> {scan.data.className}</p>
                  <p><span className="text-gray-400">Phone:</span> {scan.data.phone}</p>
                  {scan.data.altPhone && (
                    <p><span className="text-gray-400">Alt Phone:</span> {scan.data.altPhone}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-2">
                    Saved: {formatTimestamp(scan.timestamp)}
                  </p>
                </div>
              </div>
              
              <div className="flex justify-center gap-2">
                <button 
                  onClick={() => downloadQR(scan, 'svg')}
                  className="bg-blue-600 hover:bg-blue-700 text-white py-1 px-3 rounded text-sm transition-colors"
                >
                  Download QR
                </button>
                <button 
                  onClick={() => navigator.clipboard.writeText(scan.rawData)}
                  className="bg-gray-600 hover:bg-gray-700 text-white py-1 px-3 rounded text-sm transition-colors"
                >
                  Copy Data
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Saved;