import usePortfolio from '../hooks/usePortfolio'
import { templates } from './templates'

export default function PreviewCard() {
  const { data } = usePortfolio()
  const Template = (templates[data.template] || templates.minimal).component

  return <Template data={data} />
}