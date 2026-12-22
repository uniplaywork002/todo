import { InertiaLinkProps, Link } from '@inertiajs/react';
import styles from './NavLink.module.scss';

export default function NavLink({
    active = false,
    className = '',
    children,
    ...props
}: InertiaLinkProps & { active: boolean }) {
    return (
        <Link
            {...props}
            className={`${styles.link} ${active ? styles.active : ''} ${className}`}
        >
            {children}
        </Link>
    );
}
