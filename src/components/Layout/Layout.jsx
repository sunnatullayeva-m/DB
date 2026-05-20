import { Link, Outlet } from 'react-router-dom'
import logo from '../../assets/logo.svg'
import header from '../../assets/header.svg'
import styles from './Layout.module.scss'

function Layout() {
    return (
        <div>


            <div className="father">

                <img className={styles.header} src={header} alt="" />

                <div className={styles.chap}>

                    <div className="ong">


                        <img src={logo} alt="" />

                    </div>

                    <nav>

                        <Link className={styles.color} to='/' >Home</Link>
                        <Link className={styles.color} to='/about' >About</Link>
                        <Link className={styles.color} to='/services' >Services</Link>
                        <Link className={styles.color} to='/gallery' >Gallery</Link>
                        <Link className={styles.color} to='/contact' >Contact</Link>

                    </nav>


                </div>
            </div>

            <Outlet />


            <footer className={styles.footer}>
                <div className={styles.top}>

                    <div className={styles.box}>
                        <img src={logo}className={styles.logo} />
                        <p className={styles.text}>Lizenzo street number 12<br />Jakarta, Indonesia</p>
                        <button className={styles.btn}>Get directions</button>
                    </div>

                    <div className={styles.box}>
                        <h3>Menu</h3>
                        <ul>
                            <li><a href="#">Home</a></li>
                            <li><a href="#">About</a></li>
                            <li><a href="#">Gallery</a></li>
                            <li><a href="#">Service</a></li>
                        </ul>
                    </div>

                    <div className={styles.box}>
                        <h3>Contact</h3>
                        <ul>
                            <li><a href="#">E-mail</a></li>
                            <li><a href="#">Mobile</a></li>
                            <li><a href="#">Whatsapp</a></li>
                            <li><a href="#">Fax</a></li>
                        </ul>
                    </div>

                    <div className={styles.box}>
                        <h3>Career</h3>
                        <ul>
                            <li><a href="#">Job</a></li>
                            <li><a href="#">Part-time</a></li>
                            <li><a href="#">Internship</a></li>
                            <li><a href="#">Service</a></li>
                        </ul>
                    </div>

                    <div className={styles.box}>
                        <h3>Business</h3>
                        <ul>
                            <li><a href="#">Affiliate</a></li>
                            <li><a href="#">Collaboration</a></li>
                            <li><a href="#">Investment</a></li>
                            <li><a href="#">People</a></li>
                        </ul>
                    </div>

                </div>

                <div className={styles.bottom}>
                    <p>2021 - Copyright ZHB Studio</p>
                </div>
            </footer>


        </div>
    )
}

export default Layout