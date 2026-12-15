import { createContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

export const PortfolioContext = createContext(null)

const initialData = {
  personal: { name: '', title: '', email: '', location: '', photo: '' },
  about: '',
  skills: [],
  projects: [],
  education: [],
  social: { github: '', linkedin: '', twitter: '' },
  template: 'minimal',
  theme: 'light',
}

const newId = () => Date.now() + Math.random()

export function PortfolioProvider({ children }) {
  const [data, setData] = useLocalStorage('portfolioforge-data', initialData)

  // Simple fields
  const setPersonal = (field, value) =>
    setData((d) => ({ ...d, personal: { ...d.personal, [field]: value } }))

  const setSocial = (field, value) =>
    setData((d) => ({ ...d, social: { ...d.social, [field]: value } }))

  const setAbout = (value) => setData((d) => ({ ...d, about: value }))
  const setTemplate = (template) => setData((d) => ({ ...d, template }))
  const toggleTheme = () =>
    setData((d) => ({ ...d, theme: d.theme === 'light' ? 'dark' : 'light' }))

  // Skills
  const addSkill = (skill) => {
    const clean = skill.trim()
    if (!clean) return
    setData((d) =>
      d.skills.includes(clean) ? d : { ...d, skills: [...d.skills, clean] }
    )
  }
  const removeSkill = (skill) =>
    setData((d) => ({ ...d, skills: d.skills.filter((s) => s !== skill) }))

  // Projects and Education (dono list wale hain, isliye generic helpers)
  const addItem = (section, item) =>
    setData((d) => ({ ...d, [section]: [...d[section], { id: newId(), ...item }] }))

  const updateItem = (section, id, field, value) =>
    setData((d) => ({
      ...d,
      [section]: d[section].map((it) =>
        it.id === id ? { ...it, [field]: value } : it
      ),
    }))

  const removeItem = (section, id) =>
    setData((d) => ({ ...d, [section]: d[section].filter((it) => it.id !== id) }))

  const resetPortfolio = () => setData(initialData)

  const value = {
    data,
    setPersonal, setSocial, setAbout, setTemplate, toggleTheme,
    addSkill, removeSkill,
    addItem, updateItem, removeItem,
    resetPortfolio,
  }

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
}