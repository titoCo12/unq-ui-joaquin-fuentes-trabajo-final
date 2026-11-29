import './Message.css';

function Message({text, rejected, loading}) {
    let className = 'word-message';
    if (loading) className += ' loading';
    else if (rejected) className += ' rejected';

    return <p className={className}>{loading ? '' : text}</p>;
}
export default Message;