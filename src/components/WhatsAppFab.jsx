import Icon from './Icon.jsx'
import { waLink } from '../data/site.js'

export default function WhatsAppFab() {
  return (
    <a className="fab" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with AS14 Nalbari Wear on WhatsApp">
      <Icon name="whatsapp" size={30} strokeWidth={1.8} />
    </a>
  )
}
