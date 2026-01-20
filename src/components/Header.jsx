import React from "react"
import './Header.css'

const Header = () => (
    <header className="header">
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
            <img src="./assets/svg/LockOn.svg" alt="замок" />
            <a href="">Админ</a>
        </div>
    </header>
)
export default Header