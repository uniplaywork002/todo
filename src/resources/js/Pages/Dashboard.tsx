import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import styles from './Dashboard.module.scss';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className={styles.heading}>
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className={styles.page}>
                <div className={styles.container}>
                    <div className={styles.panel}>
                        <div className={styles.content}>
                            You're logged in!
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
