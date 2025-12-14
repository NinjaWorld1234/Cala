import React, { useState } from 'react';

const Calculator: React.FC = () => {
  const [input, setInput] = useState<string>('0');
  const [currentOperator, setCurrentOperator] = useState<string | null>(null);
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [waitingForNewInput, setWaitingForNewInput] = useState<boolean>(false);

  const handleNumberClick = (num: string) => {
    if (waitingForNewInput) {
      setInput(num);
      setWaitingForNewInput(false);
    } else {
      setInput(prevInput => (prevInput === '0' && num !== '.' ? num : prevInput + num));
    }
  };

  const handleDecimalClick = () => {
    if (waitingForNewInput) {
      setInput('0.');
      setWaitingForNewInput(false);
    } else if (!input.includes('.')) {
      setInput(prevInput => prevInput + '.');
    }
  };

  const calculate = (val1: string, val2: string, operator: string): string => {
    const num1 = parseFloat(val1);
    const num2 = parseFloat(val2);

    if (isNaN(num1) || isNaN(num2)) return 'Error';

    switch (operator) {
      case '+':
        return (num1 + num2).toString();
      case '-':
        return (num1 - num2).toString();
      case '*':
        return (num1 * num2).toString();
      case '/':
        if (num2 === 0) return 'Error';
        return (num1 / num2).toString();
      default:
        return val2; 
    }
  };

  const handleOperatorClick = (operator: string) => {
    if (previousValue === null) {
      setPreviousValue(input);
      setCurrentOperator(operator);
      setWaitingForNewInput(true);
    } else if (currentOperator) {
      const result = calculate(previousValue, input, currentOperator);
      setInput(result);
      setPreviousValue(result);
      setCurrentOperator(operator);
      setWaitingForNewInput(true);
    }
  };

  const handleEqualsClick = () => {
    if (previousValue !== null && currentOperator !== null) {
      const result = calculate(previousValue, input, currentOperator);
      setInput(result);
      setPreviousValue(null);
      setCurrentOperator(null);
      setWaitingForNewInput(true);
    }
  };

  const handleClearClick = () => {
    setInput('0');
    setCurrentOperator(null);
    setPreviousValue(null);
    setWaitingForNewInput(false);
  };

  const calculatorContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    width: '300px',
    margin: '50px auto',
    border: '1px solid #ccc',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif'
  };

  const displayStyle: React.CSSProperties = {
    backgroundColor: '#222',
    color: '#fff',
    fontSize: '2.5em',
    padding: '20px',
    textAlign: 'right',
    borderTopLeftRadius: '8px',
    borderTopRightRadius: '8px',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
    minHeight: '1.5em'
  };

  const buttonGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '1px',
    backgroundColor: '#eee'
  };

  const getButtonStyle = (type: 'number' | 'operator' | 'equals', gridColumn?: string): React.CSSProperties => {
    let backgroundColor = '#f0f0f0';
    let color = '#333';
    if (type === 'operator') {
      backgroundColor = '#f9a825';
      color = '#fff';
    } else if (type === 'equals') {
      backgroundColor = '#4caf50';
      color = '#fff';
    }

    return {
      padding: '20px',
      fontSize: '1.5em',
      border: 'none',
      cursor: 'pointer',
      backgroundColor,
      color,
      gridColumn,
      transition: 'background-color 0.2s ease'
    };
  };

  return (
    <div style={calculatorContainerStyle}>
      <div style={displayStyle}>
        {input}
      </div>
      <div style={buttonGridStyle}>
        <button onClick={handleClearClick} style={getButtonStyle('operator', 'span 3')}>C</button>
        <button onClick={() => handleOperatorClick('/')} style={getButtonStyle('operator')}>/</button>

        <button onClick={() => handleNumberClick('7')} style={getButtonStyle('number')}>7</button>
        <button onClick={() => handleNumberClick('8')} style={getButtonStyle('number')}>8</button>
        <button onClick={() => handleNumberClick('9')} style={getButtonStyle('number')}>9</button>
        <button onClick={() => handleOperatorClick('*')} style={getButtonStyle('operator')}>*</button>

        <button onClick={() => handleNumberClick('4')} style={getButtonStyle('number')}>4</button>
        <button onClick={() => handleNumberClick('5')} style={getButtonStyle('number')}>5</button>
        <button onClick={() => handleNumberClick('6')} style={getButtonStyle('number')}>6</button>
        <button onClick={() => handleOperatorClick('-')} style={getButtonStyle('operator')}>-</button>

        <button onClick={() => handleNumberClick('1')} style={getButtonStyle('number')}>1</button>
        <button onClick={() => handleNumberClick('2')} style={getButtonStyle('number')}>2</button>
        <button onClick={() => handleNumberClick('3')} style={getButtonStyle('number')}>3</button>
        <button onClick={() => handleOperatorClick('+')} style={getButtonStyle('operator')}>+</button>

        <button onClick={() => handleNumberClick('0')} style={getButtonStyle('number', 'span 2')}>0</button>
        <button onClick={handleDecimalClick} style={getButtonStyle('number')}>.</button>
        <button onClick={handleEqualsClick} style={getButtonStyle('equals')}>=</button>
      </div>
    </div>
  );
};

export default Calculator;
