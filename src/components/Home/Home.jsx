import logo from '../../assets/logo.svg'
import styles from './Home.module.scss'
import about from '../../assets/Home.svg'
import Card from '../../assets/Card.svg'

function Home() {
    return (
        <div>


            <div className="father">

                <h1 className={styles.h1}>
                    We build your dream house <br />
                    well and professionally
                </h1>

                <p className={styles.h2} >
                    Our team can build a house according to your wishes. <br />
                    Any design and concept, we will help make it happen
                </p>

                <div className={styles.button}>

                    <button className={styles.btn}>

                        Contact us

                    </button>

                </div>

            </div>
            <div className={styles.about}>

                <img src={about} alt="" />

            </div>

            <div className={styles.ours}>

                <h1 className={styles.our}>
                    Our services
                </h1>

                <p className={styles.our1}>Our services include building new buildings <br />
                    and renovating old buildings</p>

            </div>

            <div className={styles.cards}>

                <div className="card">

                    <img src={Card} alt="" />

                </div>

                <div className={styles.card1}>

                    <h3>
                        Interior Design
                    </h3>

                    <p>We have an interior designer <br />
                        for design your perfect <br />
                        inside house</p>

                </div>


                <div className={styles.card1}>

                    <h3>
                        Interior Design
                    </h3>

                    <p>We have an interior designer <br />
                        for design your perfect <br />
                        inside house</p>

                </div>


                <div className={styles.card1}>

                    <h3>
                        Interior Design
                    </h3>

                    <p>We have an interior designer <br />
                        for design your perfect <br />
                        inside house</p>

                </div>


            </div>


        </div>
    )
}

export default Home;