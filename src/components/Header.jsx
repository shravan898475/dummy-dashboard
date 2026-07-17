const Header = ({ title, subtitle }) => {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Operations dashboard</p>
        {/* <h1>{title}</h1> */}
      </div>
      <div className="topbar-actions">
        <div className="chip">Live sync</div>
        <div className="avatar">JD</div>
      </div>
      {/* <p className="topbar-subtitle">{subtitle}</p> */}
    </header>
  )
}

export default Header
