const WorksCard = ({ title, image }) => {
  return (
    <div className="work-card">
      <div className="work-card__image">
        <img src={image} alt={title} />
      </div>
      <p>{title}</p>
    </div>
  )
}

export default WorksCard
