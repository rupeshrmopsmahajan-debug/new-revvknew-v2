import { useTranslation } from 'react-i18next'

export function NotFound() {
  const { t } = useTranslation()

  return (
    <div className="content-container section-padding flex flex-col items-center justify-center text-sm max-md:px-4">
      <h1 className="text-8xl font-bold text-primary md:text-9xl">404</h1>
      <div className="my-5 h-1 w-16 rounded bg-primary md:my-7"></div>
      <p className="text-2xl font-bold text-gray-800 md:text-3xl">
        {t('notFound.title')}
      </p>
      <p className="mt-4 max-w-md text-center text-sm text-gray-500 md:text-base">
        {t('notFound.body')}
      </p>
      <div className="mt-6 flex items-center gap-4">
        <a href="#" className="btn btn-primary">
          Return Home
        </a>
        <a href="#" className="btn btn-outline">
          Contact support
        </a>
      </div>
    </div>
  )
}
