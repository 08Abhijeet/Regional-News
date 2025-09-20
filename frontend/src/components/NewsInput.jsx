import React, { useState } from 'react';
import styles from './NewsInput.module.css'; // Import the CSS module

const NewsInput = ({ onFileUpload }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleFileChange = (event) => {
    setSelectedFiles(Array.from(event.target.files));
  };

  const handleUploadClick = () => {
    if (selectedFiles.length > 0) {
      onFileUpload(selectedFiles);
      setSelectedFiles([]); // Clear selected files after upload
      // Optionally, reset the file input field if needed
      document.getElementById('article-upload').value = null;
    }
  };

  const getFileNameDisplay = () => {
    if (selectedFiles.length === 0) {
      return 'No file chosen';
    } else if (selectedFiles.length === 1) {
      return selectedFiles[0].name;
    } else {
      return `${selectedFiles.length} files chosen`;
    }
  };

  return (
    <div className={styles.inputCard}>
      <label htmlFor="article-upload" className={styles.inputLabel}>
        Upload regional news articles (.txt files):
      </label>
      <div className={styles.fileInputContainer}>
        <input
          type="file"
          id="article-upload"
          accept=".txt"
          multiple
          onChange={handleFileChange}
          className={styles.fileInput} // Apply module style
        />
        {/* Display chosen file names (optional, can be done with a span next to file input) */}
        <span className={styles.fileNameDisplay}>{getFileNameDisplay()}</span>
      </div>
      <button 
        onClick={handleUploadClick} 
        className={styles.uploadButton} // Apply module style
        disabled={selectedFiles.length === 0}
      >
        Upload Articles
      </button>
    </div>
  );
};

export default NewsInput;