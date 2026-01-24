import './Works.css'
import works from '../../assets/data/works.json'

import firtstImg from '../../assets/img/first.png'
import secondImg from '../../assets/img/second.jpg'
import threeImg from '../../assets/img/three.jpg'
import fourImg from '../../assets/img/four.jpg'
import fiveImg from '../../assets/img/five.jpg'


const images = {
    first: firtstImg,
    second: secondImg,
    third: threeImg,
    four: fourImg,
    five: fiveImg
}


const WorksCard = () => {
  return (
    <section>
      {works.map(works => (
        <WorksCard
          key={works.id}
          title={works.title}
          image={images[works.imageKey]}
        />
      ))}
    </section>
  )
}

export default WorksCard




