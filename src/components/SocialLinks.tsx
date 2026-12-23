const socialProfiles = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/ronalds_time',
    icon: 'instagram',
  },
  {
    name: 'TikTok · lives',
    href: 'https://www.tiktok.com/@ronalds_time1',
    icon: 'tiktok',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/people/Ronalds-Time/61587839295245/',
    icon: 'facebook',
  },
] as const

function SocialIcon({
  name,
}: {
  name: (typeof socialProfiles)[number]['icon']
}) {
  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle className="social-links__icon-dot" cx="17.6" cy="6.8" r="1" />
      </svg>
    )
  }

  if (name === 'facebook') {
    return (
      <svg
        className="social-links__icon--facebook"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path d="M14.2 20.5v-7.3h2.5l.4-3h-2.9V8.3c0-.9.3-1.5 1.5-1.5h1.5V4.1c-.3 0-1.2-.1-2.3-.1-2.4 0-4 1.5-4 4.1v2.1H8.3v3h2.6v7.3h3.3Z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14 3.5v10.2a3.7 3.7 0 1 1-3.7-3.7" />
      <path d="M14 5c1.1 2 2.7 3.2 5 3.6" />
    </svg>
  )
}

function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <nav
      className={`social-links ${className}`.trim()}
      aria-label={
        className === 'social-links--footer'
          ? 'Redes sociales del pie'
          : 'Redes sociales'
      }
    >
      {socialProfiles.map((profile) => (
        <a
          key={profile.name}
          href={profile.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visitar ${profile.name} de Ronald's Time`}
        >
          <SocialIcon name={profile.icon} />
          <span>{profile.name}</span>
        </a>
      ))}
    </nav>
  )
}

export default SocialLinks
