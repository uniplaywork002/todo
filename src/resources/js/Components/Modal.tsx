import {
    Dialog,
    DialogPanel,
    Transition,
    TransitionChild,
} from '@headlessui/react';
import { PropsWithChildren } from 'react';
import styles from './Modal.module.scss';

export default function Modal({
    children,
    show = false,
    maxWidth = '2xl',
    closeable = true,
    onClose = () => {},
}: PropsWithChildren<{
    show: boolean;
    maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
    closeable?: boolean;
    onClose: CallableFunction;
}>) {
    const close = () => {
        if (closeable) {
            onClose();
        }
    };

    return (
        <Transition show={show}>
            <Dialog
                as="div"
                id="modal"
                className={styles.modal}
                onClose={close}
            >
                <TransitionChild
                    enter={styles.fadeEnter}
                    enterFrom={styles.fadeEnterFrom}
                    enterTo={styles.fadeEnterTo}
                    leave={styles.fadeLeave}
                    leaveFrom={styles.fadeLeaveFrom}
                    leaveTo={styles.fadeLeaveTo}
                >
                    <div className={styles.overlay} />
                </TransitionChild>

                <TransitionChild
                    enter={styles.panelEnter}
                    enterFrom={styles.panelEnterFrom}
                    enterTo={styles.panelEnterTo}
                    leave={styles.panelLeave}
                    leaveFrom={styles.panelLeaveFrom}
                    leaveTo={styles.panelLeaveTo}
                >
                    <DialogPanel
                        className={`${styles.panel} ${styles[maxWidth]}`}
                    >
                        {children}
                    </DialogPanel>
                </TransitionChild>
            </Dialog>
        </Transition>
    );
}
