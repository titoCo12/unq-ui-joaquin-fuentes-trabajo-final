import {useState, useEffect} from 'react';
import './Input.css';

function Input({finish, scoreChange, resetTimer}) {
    const [word, setWord] = useState('');
    const [nextLetter, setNextLetter] = useState('');

    useEffect(() => {
        if (finish) setWord('');
    }, [finish]);

    return (
        <form 
            className='words-area'
            onSubmit={(e) => {
                    e.preventDefault();
                    const score = word.length;
                    if (score <= 1) return;
                    const lastChar = word.slice(-1);
                    scoreChange(score);
                    resetTimer(15);
                    setNextLetter(lastChar);
                    setWord(lastChar);
            }}>
            <input 
                className='word-input' 
                value = {word}
                onChange={
                    (e) => {
                        const value = e.target.value;
                        if (value.startsWith(nextLetter)) setWord(value);
                    }
                }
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