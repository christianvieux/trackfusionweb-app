import Link from 'next/link'
import { buttonVariants } from '@heroui/styles'

import ProductTour from './ProductTour'
import styles from './home.module.css'

export default function Home() {
    return (
        <section id="home" className={styles.home} aria-labelledby="home-title">
            <ProductTour>
                <div className={styles.intro}>
                    <p className={styles.eyebrow}>Upload · Discover · Play</p>
                    <h1 id="home-title">
                        Your audio, <span>ready to share and explore.</span>
                    </h1>
                    <p className={styles.lead}>
                        Add your own audio, stream public uploads by category,
                        genre, or mood, and save favorites to your account.
                    </p>
                    <div className={styles.actions}>
                        <Link
                            href="/signup"
                            className={buttonVariants({
                                className: styles.primaryAction,
                            })}
                        >
                            Get started
                        </Link>
                        <Link
                            href="/feed"
                            className={buttonVariants({ variant: 'outline' })}
                        >
                            Explore tracks
                        </Link>
                    </div>
                </div>
            </ProductTour>
        </section>
    )
}
