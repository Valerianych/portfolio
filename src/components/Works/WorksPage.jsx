import './Works.css'
import works from '../../assets/data/works.json'
import WorksCard from './WorksCard'

import firstImg from '../../assets/img/first.png'
import secondImg from '../../assets/img/second.jpg'
import threeImg from '../../assets/img/three.jpg'
import fourImg from '../../assets/img/four.jpg'
import fiveImg from '../../assets/img/five.jpg'

const images = {
  first: firstImg,
  second: secondImg,
  third: threeImg,
  four: fourImg,
  five: fiveImg
}

const WorksPage = () => {
  return (
    <section className='works'>
      <div className="container">
        <h2>Мои работы</h2>

      <div className="works-grid">
        {works.map((work) => (
          <WorksCard
            key={work.id}
            title={work.title}
            image={images[work.imageKey]}
          />
        ))}
      </div>
      </div>
    </section>
  )
}

export default WorksPage
