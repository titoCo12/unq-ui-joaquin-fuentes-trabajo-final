import {useState, useEffect} from 'react';
import './Input.css';

function Input({finish}) {
    const [word, setWord] = useState('');

    useEffect(() => {
        if (finish) setWord('');
    }, [finish]);


    return (
        <div className='words-area'>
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
        </div>
    );
}

export default Input