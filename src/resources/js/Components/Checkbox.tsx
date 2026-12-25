import { InputHTMLAttributes } from 'react';
import style from './Checkbox.module.scss';

export default function Checkbox({
    className = '',
    ...props
}: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            {...props}
            type="checkbox"
            className={style.checkbox}
        />
    );
}
