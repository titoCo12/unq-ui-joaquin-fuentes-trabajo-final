import {useState, useEffect, useRef} from 'react';
import './Input.css';
import {validateWord} from '../../utils/validateWord.js';
import Message from '../Message/Message';
import { normalize } from '../../utils/normalize.js';


function Input({finish, scoreChange, resetTimer}) {
    const [word, setWord] = useState('');
    const [nextLetter, setNextLetter] = useState('');
    const [message, setMessage] = useState('');
    const [isChecking, setIsChecking] = useState(false);
    const finishRef = useRef(finish);

    useEffect(() => {
        finishRef.current = finish;
        if (finish) setWord('');
    }, [finish]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const score = word.length;
        if (isChecking || score <= 1) return;

        setIsChecking(true);
        try {
            if (!word.toLowerCase().startsWith(nextLetter.toLowerCase())) {
                setMessage(`La palabra "${word}" no respeta la regla de encadenamiento`);
                return;
            }

            const exists = await validateWord(word);
            if (finishRef.current) return;

            if (!exists) {
                setMessage(`La palabra "${word}" no existe`);
                return;
            }

            const lastLetter = normalize(word.slice(-1));
            scoreChange(score);
            resetTimer(15);
            setNextLetter(lastLetter);
            setWord(lastLetter);
            setMessage(`+${score}`);
        } catch {
            setMessage('No se pudó validar la palabra');
            resetTimer(15);
        } finally {
            setIsChecking(false);
        }
    };

    return (
        <form className='words-area' onSubmit={handleSubmit}>
            <Message text={finish ? '' : message} />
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
                readOnly={isChecking}
            />
        </form>
    );
}

export default Input