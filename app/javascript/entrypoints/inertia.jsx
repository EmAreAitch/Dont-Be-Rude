import { createInertiaApp } from '@inertiajs/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import swissTheme from '../theme'
import AppLayout from '../layouts/AppLayout'

createInertiaApp({
  title: title => title ? `${title} — DONT BE RUDE` : 'DONT BE RUDE',

  resolve: (name) => {
    const pages = import.meta.glob('../pages/**/*.jsx', { eager: true })
    const page = pages[`../pages/${name}.jsx`] || pages[`../pages/${name}/Index.jsx`]

    if (!page) {
      console.error(`Inertia: Page component '${name}' not found.`)
    }

    // Default to AppLayout if no specific layout is defined on the page
    page.default.layout = page.default.layout || ((page) => <AppLayout>{page}</AppLayout>)

    return page
  },

  setup({ el, App, props }) {
    createRoot(el).render(
      <StrictMode>
        <ThemeProvider theme={swissTheme}>
          <CssBaseline />
          <App {...props} />
        </ThemeProvider>
      </StrictMode>
    )
  },

  defaults: {
    form: {
      forceIndicesArrayFormatInFormData: false,
      withAllErrors: true,
    },
    future: {
      useScriptElementForInitialPage: true,
      useDataInertiaHeadAttribute: true,
      useDialogForErrorModal: true,
      preserveEqualProps: true,
    },
  },
}).catch((error) => {
  if (document.getElementById("app")) {
    throw error
  }
})
