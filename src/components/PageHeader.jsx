const PageHeader = ({ title, subtitle, action }) => {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      {action ? <div className="page-action">{action}</div> : null}
    </div>
  )
}

export default PageHeader
