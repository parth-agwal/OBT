import React, { useState } from 'react';
import axios from 'axios';

function ExamEditor() {
  const [questions, setQuestions] = useState([
    {
      questionText: '',
      choices: [
        { label: 'A', text: '' },
        { label: 'B', text: '' },
      ],
      correctAnswer: '',
    },
  ]);

  const addQuestion = () => {
    const newQuestion = {
      questionText: '',
      choices: [
        { label: 'A', text: '' },
        { label: 'B', text: '' },
      ],
      correctAnswer: '',
    };
    setQuestions([...questions, newQuestion]);
  };

  const deleteQuestion = (index) => {
    const newQuestions = questions.filter((_, i) => i !== index);
    setQuestions(newQuestions);
  };

  const addChoice = (qIndex) => {
    setQuestions((prev) => {
      const newQuestions = [...prev];
      const question = newQuestions[qIndex];
      const lastLabel = question.choices.length
        ? question.choices[question.choices.length - 1].label
        : 'A';
      const nextLabel = String.fromCharCode(lastLabel.charCodeAt(0) + 1);
      question.choices.push({ label: nextLabel, text: '' });
      return newQuestions;
    });
  };

  const deleteChoice = (qIndex, cIndex) => {
    setQuestions((prev) => {
      const newQuestions = [...prev];
      newQuestions[qIndex].choices.splice(cIndex, 1);
      return newQuestions;
    });
  };

  const handleQuestionChange = (qIndex, value) => {
    setQuestions((prev) => {
      const newQuestions = [...prev];
      newQuestions[qIndex].questionText = value;
      return newQuestions;
    });
  };

  const handleChoiceChange = (qIndex, cIndex, value) => {
    setQuestions((prev) => {
      const newQuestions = [...prev];
      newQuestions[qIndex].choices[cIndex].text = value;
      return newQuestions;
    });
  };

  const handleCorrectAnswerChange = (qIndex, value) => {
    setQuestions((prev) => {
      const newQuestions = [...prev];
      newQuestions[qIndex].correctAnswer = value;
      return newQuestions;
    });
  };

  const saveExam = async () => {
    try {
      await axios.post('http://localhost:5000/api/exams', { questions });
      alert('Exam saved successfully!');
    } catch (error) {
      alert('Error saving exam');
      console.error(error);
    }
  };

  return (
    <div style={{ maxWidth: '700px', margin: 'auto' }}>
      <h2>{questions.length} Exam Questions :</h2>

      {questions.map((q, qIndex) => (
        <div key={qIndex} style={{ border: '1px solid #ddd', padding: 10, marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <strong>Question {qIndex + 1}</strong>
            <button onClick={() => deleteQuestion(qIndex)} style={{ backgroundColor: 'red', color: 'white', border: 'none', borderRadius: 5 }}>
              Delete Question
            </button>
          </div>
          <input
            type="text"
            placeholder="Your Question Here..."
            value={q.questionText}
            onChange={(e) => handleQuestionChange(qIndex, e.target.value)}
            style={{ width: '100%', margin: '10px 0', padding: 8 }}
          />

          <div>
            <strong>Choices</strong>
            {q.choices.map((choice, cIndex) => (
              <div key={cIndex} style={{ display: 'flex', alignItems: 'center', marginBottom: 6 }}>
                <div style={{ padding: '0 10px', border: '1px solid #ccc', borderRadius: 3 }}>{choice.label}:</div>
                <input
                  type="text"
                  placeholder={`Add Choice ${choice.label}`}
                  value={choice.text}
                  onChange={(e) => handleChoiceChange(qIndex, cIndex, e.target.value)}
                  style={{ flexGrow: 1, marginLeft: 10, padding: 6 }}
                />
                <button
                  onClick={() => deleteChoice(qIndex, cIndex)}
                  style={{
                    marginLeft: 6,
                    border: '1px solid red',
                    color: 'red',
                    background: 'none',
                    cursor: 'pointer',
                    borderRadius: 3,
                    padding: '2px 8px',
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <button onClick={() => addChoice(qIndex)} style={{ backgroundColor: '#2c7', color: 'white', border: 'none', borderRadius: 5, padding: '6px 12px' }}>
            Add a New Choice
          </button>

          <div style={{ marginTop: 10 }}>
            <strong>Correct Answer</strong>
            <input
              type="text"
              placeholder="Add the correct answer..."
              value={q.correctAnswer}
              onChange={(e) => handleCorrectAnswerChange(qIndex, e.target.value)}
              style={{ width: '100%', marginTop: 6, padding: 8 }}
            />
          </div>
        </div>
      ))}

      <button
        onClick={addQuestion}
        style={{
          padding: '8px 16px',
          borderRadius: 5,
          border: '1px solid #2c7',
          backgroundColor: 'white',
          color: '#2c7',
          cursor: 'pointer',
          marginBottom: 20,
        }}
      >
        Add a New Question
      </button>

      <div>
        <button onClick={() => alert('Cancelled')} style={{ marginRight: 10, padding: '8px 16px', backgroundColor: 'gray', color: 'white', borderRadius: 5, border: 'none' }}>
          Cancel
        </button>
        <button onClick={() => alert('Preview not implemented')} style={{ marginRight: 10, padding: '8px 16px', backgroundColor: 'blue', color: 'white', borderRadius: 5, border: 'none' }}>
          Preview Exam
        </button>
        <button onClick={saveExam} style={{ padding: '8px 16px', backgroundColor: 'green', color: 'white', borderRadius: 5, border: 'none' }}>
          Save Exam
        </button>
      </div>
    </div>
  );
}

export default ExamEditor;