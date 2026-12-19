import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import App from './App.jsx'

// Runs in Node at build time (never in the browser).
// Renders the app for one URL and returns the HTML as a string.
export async function render(url) {
  const { prelude } = await prerender(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  )

  // `prelude` is a stream; collect it into one string.
  const reader = prelude.getReader()
  const decoder = new TextDecoder()
  let html = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    html += decoder.decode(value, { stream: true })
  }
  return html + decoder.decode()
}
