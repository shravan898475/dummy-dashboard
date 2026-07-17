import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'

const stats = [
  { title: 'Revenue', value: '$84K', trend: '+12.3% vs last month', tone: 'accent' },
  { title: 'Active users', value: '18.4K', trend: '+8.1% this week', tone: 'success' },
  { title: 'Support tickets', value: '214', trend: '-14% resolved faster', tone: 'neutral' },
]

const highlights = [
  'Launch readiness is on track for the next release.',
  'Engineering velocity improved after the workflow automation update.',
  'Customer retention is above the quarterly goal.',
]

const OverviewPage = () => {
  return (
    <>
      <PageHeader
        title="Overview"
        subtitle="Track momentum, delivery health, and customer engagement from one place."
        action={<button className="ghost-btn">Export report</button>}
      />

      <section className="stats-grid">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>

      <section className="content-grid">
        <article className="panel">
          <h3>Weekly highlights</h3>
          <ul className="bullet-list">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="panel">
          <h3>Upcoming milestones</h3>
          <ul className="timeline-list">
            <li>
              <strong>Tue</strong>
              <span>Product review</span>
            </li>
            <li>
              <strong>Thu</strong>
              <span>Customer webinar</span>
            </li>
            <li>
              <strong>Fri</strong>
              <span>Release candidate</span>
            </li>
          </ul>
        </article>
      </section>
    </>
  )
}

export default OverviewPage
