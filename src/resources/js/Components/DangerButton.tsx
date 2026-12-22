import { ButtonHTMLAttributes } from 'react';
import styles from './DangerButton.module.scss';

export default function DangerButton({
    className = '',
    children,
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            {...props}
            className={`${styles.button} ${className}`}
        >
            {children}
        </button>
    );
}
