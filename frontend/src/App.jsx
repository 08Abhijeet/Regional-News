import React, { useState } from 'react';
import NewsInput from './components/NewsInput';
import { uploadArticles, summarizeText } from './api';
import Navbar from './components/Navbar';
import styles from './App.module.css'; // Import the App CSS module
import './index.css'; // Keep global styles for body or other non-component-specific styles here

function App() {
  const [articles, setArticles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [summarizingIndex, setSummarizingIndex] = useState(null);
  const [showOriginalModal, setShowOriginalModal] = useState(false);
  const [currentOriginalArticle, setCurrentOriginalArticle] = useState({ filename: '', text: '' });

  const handleFileUpload = async (files) => {
    setUploading(true);
    setArticles([]);

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('files', files[i]);
    }

    try {
      const response = await uploadArticles(formData);
      setArticles(response.processed_articles.map(article => ({
        ...article,
        summary: null,
      })));
    } catch (error) {
      console.error("Error uploading files:", error);
      alert("Failed to upload articles. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleSummarize = async (index) => {
    setSummarizingIndex(index);
    const articleToSummarize = articles[index];
    try {
      const summary = await summarizeText(articleToSummarize.translated_text);
      setArticles(prevArticles =>
        prevArticles.map((article, i) =>
          i === index ? { ...article, summary } : article
        )
      );
    } catch (error) {
      console.error("Error summarizing article:", error);
      alert("Failed to summarize article. Please try again.");
    } finally {
      setSummarizingIndex(null);
    }
  };

  const openOriginalModal = (filename, text) => {
    setCurrentOriginalArticle({ filename, text });
    setShowOriginalModal(true);
    document.body.classList.add(styles.modalOpen); // Use module class
  };

  const closeOriginalModal = () => {
    setShowOriginalModal(false);
    setCurrentOriginalArticle({ filename: '', text: '' });
    document.body.classList.remove(styles.modalOpen); // Use module class
  };

  return (
    <div className={styles.appBg}>
      <Navbar />
      <div className={styles.mainContent}>
        <NewsInput onFileUpload={handleFileUpload} />

        {uploading && <p className={styles.loadingMessage}>Uploading and translating articles...</p>}

        <div className={styles.articlesList}>
          {articles.map((article, index) => (
            <div key={index} className={`${styles.articleItem} ${styles.outputCard}`}>
              <h3 className={styles.articleFilename} onClick={() => openOriginalModal(article.filename, article.original_text)}>
                Original File: {article.filename}
              </h3>
              <h4>Translated Article (English):</h4>
              <p>{article.translated_text}</p>
              <button
                onClick={() => handleSummarize(index)}
                className={styles.summarizeBtn}
                disabled={summarizingIndex === index}
              >
                {summarizingIndex === index ? 'Summarizing...' : 'Summarize'}
              </button>

              {article.summary && (
                <div className={styles.summarySection}>
                  <h4>Summarized Article:</h4>
                  <p>{article.summary}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {showOriginalModal && (
        <div className={styles.modalOverlay} onClick={closeOriginalModal}> {/* Use module class for overlay */}
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}> 
            <div className={styles.modalHeader}>
              <h2>Original Article: {currentOriginalArticle.filename}</h2>
              <button onClick={closeOriginalModal} className={styles.modalCloseBtn}>&times;</button>
            </div>
            <div className={styles.modalBody}>
              <p>{currentOriginalArticle.text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;