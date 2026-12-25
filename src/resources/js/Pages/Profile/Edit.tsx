import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { PageProps } from '@/types';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import styles from './Edit.module.scss';

export default function Edit({
    mustVerifyEmail,
    status,
}: PageProps<{ mustVerifyEmail: boolean; status?: string }>) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className={styles.heading}>
                    Profile
                </h2>
            }
        >
            <Head title="Profile" />

            <div className={styles.page}>
                <div className={styles.container}>
                    <div className={styles.panel}>
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className={styles.formSection}
                        />
                    </div>

                    <div className={styles.panel}>
                        <UpdatePasswordForm className={styles.formSection} />
                    </div>

                    <div className={styles.panel}>
                        <DeleteUserForm className={styles.formSection} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
