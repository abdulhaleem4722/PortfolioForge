import PortfolioSite from './PortfolioSite'
import { themes } from './themes'

export default function DarkTemplate(props) {
  return <PortfolioSite {...props} theme={themes.developer} />
}