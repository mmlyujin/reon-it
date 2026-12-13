/**
 * 관리자 로그인 화면 로고.
 * 관리자 화면은 라이트/다크 모드가 있어서 두 가지 로고를 준비해 두고 테마에 맞춰 보여줘요.
 */
export function AdminLogo() {
  return (
    <>
      <style>{`
        .reon-admin-logo { display: block; width: 100%; max-width: 280px; height: auto; }
        .reon-admin-logo--dark { display: none; }
        html[data-theme='dark'] .reon-admin-logo--light { display: none; }
        html[data-theme='dark'] .reon-admin-logo--dark { display: block; }
      `}</style>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="reon-admin-logo reon-admin-logo--light" src="/brand/logo.webp" alt="리온IT" width={1096} height={336} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="reon-admin-logo reon-admin-logo--dark" src="/brand/logo-dark.webp" alt="리온IT" width={1096} height={336} />
    </>
  )
}
