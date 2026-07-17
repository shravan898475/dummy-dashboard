import PageHeader from '../components/PageHeader'

const settings = [
  { title: 'Notifications', description: 'Keep release updates flowing to your inbox.' },
  { title: 'Security', description: 'Require SSO and MFA for elevated team access.' },
  { title: 'Theme', description: 'Switch between light and dark interfaces instantly.' },
]

const SettingsPage = () => {
  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Fine-tune how your workspace behaves and looks."
        action={<button className="ghost-btn">Save changes</button>}
      />

      <section className="content-grid">
        {settings.map((item) => (
          <article key={item.title} className="panel settings-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <button className="ghost-btn">Configure</button>
          </article>
        ))}
      </section>
    </>
  )
}

export default SettingsPage
