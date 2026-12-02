import './UsedWords.css';

function UsedWords({words}) {
    return (
        <div className='used-words'>
            <h2 className='used-words-title'>Palabras usadas: {words.length}</h2>
            <p className='used-words-list'>{words.join(' -> ')}</p>
        </div>
    );
}

export default UsedWords;