const profileTabs = [
  { id: 'about', label: 'Overview', href: '/about' },
  { id: 'experience', label: 'Experience', href: '/about/experience' },
  { id: 'process', label: 'Process', href: '/about/process' },
  { id: 'credentials', label: 'Credentials', href: '/about/credentials' },
];

const ProfilePage = ({ pathname, onNavigate, pages }) => {
  const activeTab = profileTabs.find(({ href }) => href === pathname) || profileTabs[0];
  const ActivePage = pages[activeTab.id];

  return (
    <div className="profile-page-shell">
      <nav className="profile-page-tabs" aria-label="About pages">
        {profileTabs.map(({ id, label, href }) => (
          <a
            key={id}
            href={href}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(href);
            }}
            aria-current={activeTab.id === id ? 'page' : undefined}
            className={activeTab.id === id ? 'is-active' : ''}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="profile-page-content">
        <ActivePage />
      </div>
    </div>
  );
};

export default ProfilePage;
