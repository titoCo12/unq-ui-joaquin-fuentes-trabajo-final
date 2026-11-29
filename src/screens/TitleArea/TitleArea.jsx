import title from '../../assets/title.png'
import start from '../../assets/start.png'
import './TitleArea.css'

function TitleArea({ onStart }) {
  return (
    <section className="title-area">
      <img className="title" src={title} alt="Palabras Encadenadas" />
      <button className="start-button" onClick={onStart}>
        <img className="start-image" src={start} alt="Jugar" />
      </button>
    </section>
  )
}

export default TitleArea