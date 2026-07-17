import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'

const metrics = [
  { title: 'Conversion', value: '6.8%', trend: '+0.9% from last week', tone: 'accent' },
  { title: 'Bounce rate', value: '21%', trend: '-3.2% improved', tone: 'success' },
  { title: 'Average session', value: '04:12', trend: '+22 sec', tone: 'neutral' },
]

const AnalyticsPage = () => {
  return (
    <>
      <PageHeader
        title="Analytics"
        subtitle="Inspect growth signals and engagement trends across key product moments."
        action={<button className="ghost-btn">Refresh</button>}
      />

      <section className="stats-grid">
        {metrics.map((metric) => (
          <StatCard key={metric.title} {...metric} />
        ))}
      </section>

      <section className="panel chart-card">
        <h3>Audience activity</h3>
        <div className="bars" aria-label="Simple analytics chart">
          {[42, 68, 54, 81, 73, 91].map((height, index) => (
            <div key={index} className="bar" style={{ height: `${height}%` }} />
          ))}
        </div>
      </section>
    </>
  )
}

export default AnalyticsPage
