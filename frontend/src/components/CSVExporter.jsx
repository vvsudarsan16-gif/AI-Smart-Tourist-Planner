import React from 'react';
import { Download } from 'lucide-react';

const CSVExporter = ({ destinationName, originName, distance, itinerary }) => {
  
  const handleExportCSV = () => {
    if (!itinerary || !itinerary.days) {
      alert("No active itinerary found to export!");
      return;
    }

    // Prepare CSV header rows
    let csvContent = `Voyage Report: ${originName} to ${destinationName}\r\n`;
    csvContent += `Distance: ${distance} km\r\n`;
    csvContent += `Generated: ${new Date().toLocaleDateString('en-IN')}\r\n\r\n`;
    csvContent += `Day,Time,Activity/Sight,Description,Estimated Cost (INR),Recommended Transport\r\n`;

    // Loop through days
    itinerary.days.forEach(day => {
      day.activities.forEach(act => {
        // Escape quotes to prevent CSV parsing glitches
        const placeEsc = act.place.replace(/"/g, '""');
        const descEsc = act.description.replace(/"/g, '""');
        const transEsc = act.transport.replace(/"/g, '""');
        
        csvContent += `Day ${day.dayNumber},"${act.time}","${placeEsc}","${descEsc}",₹${act.cost},"${transEsc}"\r\n`;
      });
    });

    // Create Blob and trigger download
    try {
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `voyage_${destinationName.toLowerCase()}_itinerary.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      console.error(e);
      alert("Failed to export itinerary file.");
    }
  };

  return (
    <button 
      onClick={handleExportCSV}
      style={{
        background: 'none',
        border: 'none',
        color: 'var(--bg-parchment-dark)',
        cursor: 'pointer',
        padding: '4px',
        display: 'flex',
        alignItems: 'center'
      }}
      title="Download CSV Itinerary"
    >
      <Download size={20} />
    </button>
  );
};

export default CSVExporter;
