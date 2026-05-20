import styles from './Gallery.module.scss'
import gallery1 from '../../assets/gallery1.svg'
import gallery2 from '../../assets/gallery2.svg'
import gallery3 from '../../assets/gallery3.svg'
import gallery4 from '../../assets/gallery4.svg'
import gallery5 from '../../assets/gallery5.svg'
import gallery6 from '../../assets/gallery6.svg'


function Gallery() {
    return (
        <div>

            <h1 className={styles.about}>Here some our best works</h1>

            <div className={styles.box}>

                <div className={styles.card}>

                    <img src={gallery1} alt="" />
                    <h3>Interior design</h3>
                    <p>3 Months work time</p>

                    <button className={styles.btn}>

                        See process
                    </button>

                </div>

                <div className={styles.card}>

                    <img src={gallery2} alt="" />
                    <h3>Interior design</h3>
                    <p>3 Months work time</p>

                    <button className={styles.btn}>

                        See process
                    </button>

                </div>

                <div className={styles.card}>

                    <img src={gallery3} alt="" />
                    <h3>Interior design</h3>
                    <p>3 Months work time</p>

                    <button className={styles.btn}>

                        See process
                    </button>

                </div>

            </div>



            <div className={styles.box1}>

                <div className={styles.card}>

                    <img src={gallery4} alt="" />
                    <h3>Interior design</h3>
                    <p>3 Months work time</p>

                    <button className={styles.btn}>

                        See process
                    </button>

                </div>

                <div className={styles.card}>

                    <img src={gallery5} alt="" />
                    <h3>Interior design</h3>
                    <p>3 Months work time</p>

                    <button className={styles.btn}>

                        See process
                    </button>

                </div>

                <div className={styles.card}>

                    <img src={gallery6} alt="" />
                    <h3>Interior design</h3>
                    <p>3 Months work time</p>

                    <button className={styles.btn}>

                        See process
                    </button>

                </div>

            </div>


        </div>
    )
}

export default Gallery