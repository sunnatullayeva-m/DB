import styles from './About.module.scss'
import about1 from '../../assets/about1.svg'

function About() {
    return (
        <div>

            <h1 className={styles.about}>About our story - We are <br />
                the best team</h1>

            <div className={styles.about1}>

                <img src={about1} alt="" />

            </div>

        </div>
    )
}

export default About