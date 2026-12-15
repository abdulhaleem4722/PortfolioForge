import PortfolioSite from './PortfolioSite'
import { themes } from './themes'

export default function ColorfulTemplate(props) {
  return <PortfolioSite {...props} theme={themes.executive} />
}