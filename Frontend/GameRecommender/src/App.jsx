import './App.css'
import SurveyForm from './components/Survey/SurveyForm.jsx';
import SurveyResult from './components/Survey/SurveyResult.jsx';
import { useState } from "react";


function App() {
  const [recommendations, setRecommendations] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  

  const handleSubmit = async (filters) => {
    console.log("Submitting filters:", filters);

    const response = await fetch("http://localhost:5215/api/recommend", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(filters)
    });

    const data = await response.json();
    console.log("Received response:", data);
    setRecommendations(data);
    setIsModalOpen(true);

    console.log("Type:", Array.isArray(data), "Data:", data);
  };
  
  const closeModal = () => {
    setIsModalOpen(false);
  }

  return (
    <div className="main-container">
      <h1 className="main-title">GameRecommender</h1>
      <div>
        <SurveyForm onSubmit={handleSubmit} />
      </div>
      
      {isModalOpen && recommendations.length > 0 && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <SurveyResult result={recommendations} />
          </div>

        </div>
      )}

    </div>
    
  )
}

export default App
