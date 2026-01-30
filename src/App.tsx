import { useState, useRef } from 'react';
import DrawingCanvas from './components/DrawingCanvas';
import type { DrawingCanvasHandle } from './types/canvas';
import { getRandomWord } from './utils/words';
import { analyzeDrawing, detectTextInImage } from './utils/gemini';
import './App.css';

type GameState = 'waiting' | 'drawing' | 'analyzing' | 'result';

function App() {
  const [gameState, setGameState] = useState<GameState>('waiting');
  const [currentWord, setCurrentWord] = useState('');
  const [aiGuess, setAiGuess] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [totalGames, setTotalGames] = useState(0);
  const canvasRef = useRef<DrawingCanvasHandle>(null);

  const startNewGame = () => {
    const word = getRandomWord();
    setCurrentWord(word);
    setGameState('drawing');
    setAiGuess('');
    setIsCorrect(false);
  };

  const handleSubmit = async () => {
    setGameState('analyzing');

    try {
      if (!canvasRef.current) {
        throw new Error('캔버스를 찾을 수 없습니다.');
      }

      const imageData = canvasRef.current.getImageData();
      if (!imageData) {
        throw new Error('그림 데이터를 가져올 수 없습니다.');
      }

      // 1. 먼저 이미지에 텍스트가 있는지 감지
      const detectedText = await detectTextInImage(imageData);
      
      // 2. 텍스트가 정답과 일치하는지 확인 (부정행위 감지)
      const isCheating = 
        detectedText !== '없음' && 
        (detectedText.toLowerCase().includes(currentWord.toLowerCase()) ||
         currentWord.toLowerCase().includes(detectedText.toLowerCase()));
      
      // 3. 부정행위가 감지되면 자동으로 틀린 판정
      if (isCheating) {
        setAiGuess(`글자 감지: "${detectedText}" (그림을 그려야 합니다!)`);
        setIsCorrect(false);
        setTotalGames(totalGames + 1);
        setGameState('result');
        return;
      }

      // 4. 정상적인 그림 분석 진행
      const guess = await analyzeDrawing(imageData);
      setAiGuess(guess);

      const correct = 
        guess.toLowerCase().includes(currentWord.toLowerCase()) ||
        currentWord.toLowerCase().includes(guess.toLowerCase());
      
      setIsCorrect(correct);
      setTotalGames(totalGames + 1);
      
      if (correct) {
        setScore(score + 1);
      }

      setGameState('result');
    } catch (error) {
      console.error('오류 발생:', error);
      alert('그림 분석 중 오류가 발생했습니다. API 키를 확인해주세요.');
      setGameState('drawing');
    }
  };

  const handleCanvasClear = () => {
    // 필요시 추가 로직
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🎨 AI 그림 맞추기 게임</h1>
        <div className="score">
          점수: {score}
        </div>
      </header>

      <main className="main">
        {gameState === 'waiting' && (
          <div className="welcome">
            <h2>AI가 당신의 그림을 맞춰볼게요!</h2>
            <p>주제를 받고 그림을 그리면 AI가 무엇을 그렸는지 맞춥니다.</p>
            <button onClick={startNewGame} className="start-button">
              게임 시작
            </button>
          </div>
        )}

        {gameState === 'drawing' && (
          <div className="game-area">
            <div className="word-display">
              <h2>주제: <span className="word">{currentWord}</span></h2>
              <p>위 주제를 그림으로 그려주세요!</p>
            </div>
            <DrawingCanvas ref={canvasRef} onClear={handleCanvasClear} />
            <button onClick={handleSubmit} className="submit-button">
              AI에게 보여주기
            </button>
          </div>
        )}

        {gameState === 'analyzing' && (
          <div className="analyzing">
            <div className="spinner"></div>
            <h2>AI가 그림을 분석하고 있습니다...</h2>
          </div>
        )}

        {gameState === 'result' && (
          <div className="result">
            <div className={`result-box ${isCorrect ? 'correct' : 'incorrect'}`}>
              <h2>{isCorrect ? '🎉 정답!' : '❌ 아쉽네요!'}</h2>
              <div className="result-details">
                <p>
                  <strong>주제:</strong> {currentWord}
                </p>
                <p>
                  <strong>AI의 추측:</strong> {aiGuess}
                </p>
              </div>
            </div>
            <div className="result-actions">
              <button onClick={startNewGame} className="next-button">
                다음 게임
              </button>
              <button
                onClick={() => {
                  setGameState('waiting');
                  setScore(0);
                  setTotalGames(0);
                }}
                className="reset-button"
              >
                게임 종료
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
