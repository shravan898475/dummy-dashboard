const StatCard = ({ title, value, trend, tone = 'default' }) => {
  return (
    <article className={`stat-card ${tone}`}>
      <p>{title}</p>
      <h3>{value}</h3>
      <span>{trend}</span>
    </article>
  )
}

export default StatCard
