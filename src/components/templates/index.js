import MinimalTemplate from './MinimalTemplate'
import DarkTemplate from './DarkTemplate'
import ColorfulTemplate from './ColorfulTemplate'

export const templates = {
  minimal: { label: 'Minimal', component: MinimalTemplate },
  dark: { label: 'Dark', component: DarkTemplate },
  colorful: { label: 'Colorful', component: ColorfulTemplate },
}