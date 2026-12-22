import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import styles from './Welcome.module.scss';

export default function Welcome({ auth }: PageProps) {
    return (
        <>
            <Head title="Welcome" />

            <div className={styles.page}>
                <header className={styles.header}>
                    <div className={styles.headerInner}>
                        <Link href="/" className={styles.logo}>
                            <span className={styles.logoIcon}>T</span>
                            <span>やることリスト</span>
                        </Link>

                        <nav className={styles.navigation}>
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className={styles.loginLink}
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className={styles.loginLink}
                                    >
                                        ログイン
                                    </Link>

                                    <Link
                                        href={route('register')}
                                        className={styles.registerButton}
                                    >
                                        新規登録
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                <main>
                    <section className={styles.hero}>
                        <div className={styles.heroContent}>
                            <span className={styles.badge}>
                                Simple Task Management
                            </span>

                            <h1 className={styles.title}>
                                毎日のタスクを、
                                <br />
                                <span>もっとシンプルに。</span>
                            </h1>

                            <p className={styles.description}>
                                やるべきことを整理して、
                                <br />
                                大切なことに集中できる毎日を始めましょう。
                            </p>
                        </div>

                        <div className={styles.heroVisual}>
                            <div className={styles.visualCard}>
                                <div className={styles.visualHeader}>
                                    <div>
                                        <span className={styles.visualLabel}>
                                            MY TASKS
                                        </span>
                                        <h2>今日のタスク</h2>
                                    </div>

                                    <span className={styles.visualDate}>
                                        TODAY
                                    </span>
                                </div>

                                <div className={styles.taskList}>
                                    <div className={styles.task}>
                                        <span className={styles.checked}>
                                            ✓
                                        </span>
                                        <span className={styles.completed}>
                                            メールを確認する
                                        </span>
                                    </div>

                                    <div className={styles.task}>
                                        <span className={styles.checked}>
                                            ✓
                                        </span>
                                        <span className={styles.completed}>
                                            資料を整理する
                                        </span>
                                    </div>

                                    <div className={styles.task}>
                                        <span className={styles.unchecked} />
                                        <span>プロジェクトの確認</span>
                                    </div>

                                    <div className={styles.task}>
                                        <span className={styles.unchecked} />
                                        <span>明日の予定を立てる</span>
                                    </div>
                                </div>

                                <div className={styles.progress}>
                                    <div className={styles.progressText}>
                                        <span>今日の進捗</span>
                                        <strong>50%</strong>
                                    </div>

                                    <div className={styles.progressTrack}>
                                        <div className={styles.progressBar} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className={styles.features}>
                        <div className={styles.sectionHeading}>
                            <span>FEATURES</span>
                            <h2>シンプルで使いやすい機能</h2>
                            <p>
                                日々のタスク管理に必要な機能を、わかりやすく。
                            </p>
                        </div>

                        <div className={styles.featureGrid}>
                            <article className={styles.featureCard}>
                                <div className={styles.featureIcon}>
                                    ✓
                                </div>
                                <h3>タスクの管理</h3>
                                <p>
                                    やるべきことを登録して、一覧でまとめて管理できます。
                                </p>
                            </article>

                            <article className={styles.featureCard}>
                                <div className={styles.featureIcon}>
                                    ◷
                                </div>
                                <h3>進捗の確認</h3>
                                <p>
                                    完了したタスクと未完了のタスクを簡単に確認できます。
                                </p>
                            </article>

                            <article className={styles.featureCard}>
                                <div className={styles.featureIcon}>
                                    ☆
                                </div>
                                <h3>シンプルな操作</h3>
                                <p>
                                    迷わず使える画面で、毎日のタスク管理をサポートします。
                                </p>
                            </article>
                        </div>
                    </section>
                </main>

                <footer className={styles.footer}>
                    <p>© {new Date().getFullYear()} Todo App. All rights reserved.</p>
                </footer>
            </div>
        </>
    );
}
