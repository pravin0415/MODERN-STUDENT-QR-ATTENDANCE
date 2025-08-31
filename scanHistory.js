// utils/scanHistory.js
export const saveScanToHistory = (scanData) => {
  const history = getScanHistory();
  const newScan = {
    ...scanData,
    id: Date.now(),
    timestamp: new Date().toISOString()
  };
  
  const updatedHistory = [newScan, ...history].slice(0, 50); // Keep last 50 scans
  localStorage.setItem('scanHistory', JSON.stringify(updatedHistory));
  return newScan;
};

export const getScanHistory = () => {
  try {
    return JSON.parse(localStorage.getItem('scanHistory') || '[]');
  } catch (e) {
    console.error('Error reading scan history:', e);
    return [];
  }
};

export const clearScanHistory = () => {
  localStorage.removeItem('scanHistory');
  return [];
};