const WorksCard = ({ title, image }) => {
  return (
    <div className="work-card">
      <img src={image} alt={title} />
      <p>{title}</p>
    </div>
  )
}

export default WorksCard
