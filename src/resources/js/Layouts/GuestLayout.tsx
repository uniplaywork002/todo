import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';
import styles from './GuestLayout.module.scss';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className={styles.layout}>
            <div>
                <Link href="/">
                    <ApplicationLogo className={styles.logo} />
                </Link>
            </div>

            <div className={styles.content}>
                {children}
            </div>
        </div>
    );
}
