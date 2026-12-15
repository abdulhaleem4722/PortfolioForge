import MinimalTemplate from './MinimalTemplate'
import DarkTemplate from './DarkTemplate'
import ColorfulTemplate from './ColorfulTemplate'

export const templates = {
  minimal: { label: 'Modern', component: MinimalTemplate },
  dark: { label: 'Developer', component: DarkTemplate },
  colorful: { label: 'Executive', component: ColorfulTemplate },
}