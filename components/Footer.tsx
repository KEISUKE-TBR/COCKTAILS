'use client';

export function Footer() {
  return (
    <footer className="text-center py-6 px-4">
      <p className="text-[13px]" suppressHydrationWarning style={{ color: 'var(--text-tertiary)' }}>
        Christmas Party 2026 | Build:{' '}
        {process.env.NEXT_PUBLIC_BUILD_TIME
          ? new Date(process.env.NEXT_PUBLIC_BUILD_TIME).toLocaleDateString('ja-JP', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
            })
          : 'N/A'}
      </p>
    </footer>
  );
}

