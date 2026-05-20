import services from '../../assets/Services.svg'
import styles from './Services.module.scss'
import page1 from '../../assets/page1.svg'
import page2 from '../../assets/page2.svg'


function Services() {
    return (
        <div>

            <h1 className={styles.about}>Our team services</h1>

            <div className={styles.page}>

                <img src={services} alt="" />

            </div>

            <div className={styles.page1}>

                <img src={page1} alt="" />

            </div>

            <div className={styles.page1}>

                <img src={page2} alt="" />

            </div>

        </div>
    )
}

export default Services