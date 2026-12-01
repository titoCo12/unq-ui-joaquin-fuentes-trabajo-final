import title from '../../assets/title.png'
import './TitleArea.css'

function TitleArea({ onStart }) {
  return (
    <section className="title-area">
      <img className="title" src={title} alt="Palabras Encadenadas" />
      <button className="start-button" onClick={onStart}>
        jugar
      </button>
    </section>
  )
}

export default TitleArea