import { ContactRound, Globe, Landmark, Mail, MessageSquare, Phone, ScanLine } from 'lucide-vue-next'
import type { MissionKind } from './missionPresentation'

export const desktopApps = {
  messages: { label: 'Mensajes', icon: MessageSquare },
  mail: { label: 'Correo', icon: Mail },
  browser: { label: 'Navegador', icon: Globe },
  bank: { label: 'Banca', icon: Landmark },
  contacts: { label: 'Contactos', icon: ContactRound },
  phone: { label: 'Llamadas', icon: Phone },
  scanner: { label: 'Escáner', icon: ScanLine },
}

export type DesktopApp = keyof typeof desktopApps

export const desktopMissions: Record<MissionKind, {
  apps: readonly [DesktopApp, ...DesktopApp[]]
  title: string
  objective: string
  notification: string
  message: string
}> = {
  messenger: {
    apps: ['messages', 'contacts', 'bank'], title: 'Un contacto inesperado',
    objective: 'Lee la conversación y decide cómo atender la solicitud.',
    notification: 'Mensaje recibido', message: 'Un número nuevo quiere hablar contigo.',
  },
  mail: {
    apps: ['mail', 'browser', 'bank'], title: 'Un aviso de cuenta',
    objective: 'Revisa el correo y decide cómo tratar el aviso.',
    notification: 'Nuevo correo', message: 'Tienes un mensaje sobre tu cuenta ficticia.',
  },
  shop: {
    apps: ['browser', 'bank'], title: 'Una oferta en la tienda',
    objective: 'Explora el anuncio antes de decidir sobre la compra.',
    notification: 'Anuncio disponible', message: 'Hay productos nuevos en la tienda simulada.',
  },
  call: {
    apps: ['phone', 'contacts'], title: 'Una llamada entrante',
    objective: 'Atiende o descarta el contacto y decide cómo cerrar la situación.',
    notification: 'Llamada entrante', message: 'Un número desconocido intenta comunicarse.',
  },
  scanner: {
    apps: ['scanner', 'browser', 'bank'], title: 'Un aviso de pago',
    objective: 'Examina el código y decide cómo seguir con el aviso de pago.',
    notification: 'Código a la vista', message: 'Hay un QR en el aviso de pago simulado.',
  },
}
