import { ButtonHTMLAttributes } from 'react';
import styles from './SecondaryButton.module.scss';

export default function SecondaryButton({
    type = 'button',
    className = '',
    children,
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            {...props}
            type={type}
            className={`${styles.button} ${className}`}
        >
            {children}
        </button>
    );
}
