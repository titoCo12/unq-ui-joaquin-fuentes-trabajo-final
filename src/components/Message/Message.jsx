import './Message.css';

function Message({text, loading}) {
    return <p className={loading ? 'word-message loading' : 'word-message'}>{loading ? '' : text}</p>
}

export default Message;