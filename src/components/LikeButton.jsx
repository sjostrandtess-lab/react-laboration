import React, { useState } from "react";
import './LikeButton.css';

function LikeButton() {
  const [likes, setLikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
      setShowMessage(false);
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
      setShowMessage(true);
      
      setTimeout(() => {
        setShowMessage(false);
      }, 2000);
    }
  };

  return (
    <div className="like-button-container">
      <button 
        className={`like-button ${isLiked ? 'liked' : ''}`}
        onClick={handleLike}
      >
        <span className="heart-icon">{isLiked ? '❤️' : '🤍'}</span>
        <span className="like-text">
          {isLiked ? 'Vi med!' : 'Gillar du hundar?'}
        </span>
        <span className="like-count">({likes})</span>
      </button>
      
      {showMessage && (
        <div className="like-message">
          Tack för att du gillar hundar!🐶
        </div>
      )}
    </div>
  );
}

export default LikeButton;