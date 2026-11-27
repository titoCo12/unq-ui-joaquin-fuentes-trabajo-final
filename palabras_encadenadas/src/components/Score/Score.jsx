import './Score.css'

function Score({value = 0}) {
  return (
    <div className="timer score">
      <span className={value === 0 ? 'over' : ''}>
        {String(value).padStart(4, '0')}
      </span>
    </div>
  )
}

export default Score