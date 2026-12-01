import type { Profile, NavLink } from '../types'

export const profile: Profile = {
  name: 'Shahitha Begum',
  role: 'Full Stack Software Engineer',
  tagline:
    'Full Stack Software Engineer with 4+ years of experience building web apps with React, TypeScript and Node.js.',
  location: 'Coimbatore, Tamil Nadu',
  email: 'shahithabegum97@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shahitha-begum-98a76521b/',
  resume: '/Shahitha_Begum_Resume.pdf',
  languages: ['English', 'Tamil', 'Urdu'],
}

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]