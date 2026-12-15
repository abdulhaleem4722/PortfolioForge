import PortfolioSite from './PortfolioSite'
import { themes } from './themes'

export default function MinimalTemplate(props) {
  return <PortfolioSite {...props} theme={themes.modern} />
}