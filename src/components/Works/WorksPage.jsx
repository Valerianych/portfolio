import WorksCard from "./WorksCard"


const WorksPage = () => {
    return (
        <section>
            <p>Мои работы</p>
            <div className="filter">
                <button>Web</button>
                <button>Arduino</button>
                <button>Lox</button>
            </div>
        <WorksCard/>
        </section>
    )
}

export default WorksPage