'use client';

export function Footer() {
  return (
    <footer className="footer">
      <p className="footer__greet">Merry Christmas</p>
      <p className="footer__build" suppressHydrationWarning>
        Christmas Party 2026 ｜ 更新{' '}
        {process.env.NEXT_PUBLIC_BUILD_TIME
          ? new Date(process.env.NEXT_PUBLIC_BUILD_TIME).toLocaleDateString('ja-JP', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
            })
          : ''}
      </p>
    </footer>
  );
}
