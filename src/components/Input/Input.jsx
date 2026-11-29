import {useState, useEffect} from 'react';
import './Input.css';

function Input({finish, scoreChange, resetTimer}) {
    const [word, setWord] = useState('');

    useEffect(() => {
        if (finish) setWord('');
    }, [finish]);

    return (
        <form 
            className='words-area'
            onSubmit={(e) => {
                    e.preventDefault();
                    if (!word) return;
                    const score = word.length;
                    scoreChange(score);
                    resetTimer();
                    setWord(word.charAt(score-1));
            }}>
            <input 
                className='word-input' 
                value = {word}
                onChange={(e) => setWord(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === ' ' || /[0-9]/.test(e.key)) e.preventDefault()
                }}
                onPaste={(e) => e.preventDefault()}
                disabled={finish} 
                autoFocus 
                autoComplete='off'
                placeholder= {finish? 'X_X' : '...'}
            />
        </form>
    );
}

export default Input