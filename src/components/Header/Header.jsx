import LockOn from '../../assets/svg/LockOn.svg'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
        <div className="container">
            <div className="main-head">
                <div className="left-side">
                <div>
                    <p className="icon">&lt;/&gt;</p>
                </div>
                <div>
                    <h1>Портфолио</h1>
                    <p>Программист/Разработчик</p>
                </div>
            </div>

            <div className="right-side">
                <a className="admin-btn" href="#">
                    <img className="admin-icon" src={LockOn} alt="" aria-hidden="true" />
                    <span>Админ</span>
                </a>
            </div>

            </div>
        </div>
    </header>
  )
}

export default Header
