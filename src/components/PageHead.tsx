export function PageHead({ title, description }: { title: string; description?: string }) {
  return (
    <div className="page-head">
      <div className="container">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </div>
  )
}

/** 디자인·콘텐츠가 확정되기 전 자리 표시 */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return <div className="placeholder">{children}</div>
}
