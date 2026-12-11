import { createRoot } from 'react-dom/client'

const title = 'Admin'
const container = document.getElementById('root')
if (!container) throw new Error('Missing root element')
createRoot(container).render(<h1>{title}</h1>)
