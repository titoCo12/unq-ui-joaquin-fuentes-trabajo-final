import {useState, useEffect, useRef} from 'react';
import './Input.css';
import {validateWord} from '../../utils/validateWord.js';
import Message from '../Message/Message';
import { normalize } from '../../utils/normalize.js';
import WordChain from '../WordChain/WordChain';


function Input({finish, scoreChange, resetTimer, isChecking, setIsChecking, cheated}) {
    const [word, setWord] = useState('');
    const [nextLetter, setNextLetter] = useState('');
    const [message, setMessage] = useState({text: '', rejected: false});
    const accept = (text) => setMessage({text, rejected: false});
    const reject = (text) => setMessage({text, rejected: true});
    const finishRef = useRef(finish);
    const usedWords = useRef([]);
    const [chain, setChain] = useState([]);

    useEffect(() => {
        finishRef.current = finish;
        if (finish) {
            setWord('');
            usedWords.current = [];
        }

    }, [finish]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const score = word.length;
        if (isChecking || score <= 1) return;

        setIsChecking(true);
        try {
            const normalizedWord = normalize(word);
            const lastLetter = normalizedWord.slice(-1);

            if (!normalizedWord.startsWith(nextLetter.toLowerCase())) {
                reject(`La palabra "${word}" \nno respeta la regla de encadenamiento`);
                return;
            }

            if (usedWords.current.includes(normalizedWord)) {
                reject(`La palabra "${word}" \nya fue utilizada`);
                return;
            }

            const exists = await validateWord(word);
            if (finishRef.current) return;

            if (!exists) {
                reject(`La palabra "${word}" \nno existe`);
                return;
            }
            
            scoreChange(score);
            resetTimer(15);
            setNextLetter(lastLetter);
            setWord(lastLetter);
            usedWords.current.push(normalizedWord);
            setChain(prev => [normalizedWord, ...prev].slice(0, 8));
            accept(`+${score}`);
        } catch {
            reject('No se pudó validar la palabra :(');
        } finally {
            setIsChecking(false);
        }
    };

    const endMessage = cheated
        ? 'ronda terminada por trampa!'
        : 'se acabo el tiempo!';

    return (
        <form className='words-area' onSubmit={handleSubmit}>
            <Message 
                text={finish ? endMessage : message.text}
                loading={isChecking && !finish}
                rejected={finish || message.rejected}
            />
            <div className='input-anchor'>
                <WordChain words={chain} />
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
            </div>
        </form>
    );
}

export default Input