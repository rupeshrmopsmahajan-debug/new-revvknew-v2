import { I18nextProvider } from 'react-i18next'
import { ThemeProvider } from '@/features/theme/ThemeProvider'
import i18n from '@/features/localization/i18n';

export function Providers({ children }) {
  return (
    <I18nextProvider i18n={i18n}>
      <ThemeProvider>{children}</ThemeProvider>
    </I18nextProvider>
  )
}
