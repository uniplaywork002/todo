import { ButtonHTMLAttributes } from 'react';
import styles from './PrimaryButton.module.scss';

export default function PrimaryButton({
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
