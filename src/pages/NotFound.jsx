// export function NotFoundPage() {
//   return (
//     <div className="content-container section-padding flex flex-col items-center justify-center text-sm max-md:px-4">
//       <h1 className="text-8xl font-bold text-foreground md:text-9xl">404</h1>
//       <div className="my-5 h-1 w-16 rounded bg-foreground md:my-7"></div>
//       <p className="text-2xl font-bold text-foreground md:text-3xl">Page Not Found</p>
//       <p className="mt-4 max-w-md text-center text-sm text-foreground/80 md:text-base">
//         The page you are looking for might have been removed, had its name changed, or is
//         temporarily unavailable.
//       </p>
//       <div className="mt-6 flex items-center gap-4">
//         <a href="/" className="btn btn-primary">
//           Return Home
//         </a>
//       </div>
//     </div>
//   )
// }
import { useTranslation } from 'react-i18next'

export function NotFound() {
  const { t } = useTranslation()

  return (
    <div className="content-container section-padding flex flex-col items-center justify-center text-sm max-md:px-4">
      <h1 className="text-8xl font-bold text-foreground md:text-9xl">
        {t('notFound.code')}
      </h1>
      <div className="my-5 h-1 w-16 rounded bg-foreground md:my-7"></div>
      <p className="text-2xl font-bold text-foreground md:text-3xl">
        {t('notFound.title')}
      </p>
      <p className="mt-4 max-w-md text-center text-sm text-foreground/80 md:text-base">
        {t('notFound.body')}
      </p>
      <div className="mt-6 flex items-center gap-4">
        <a href="/" className="btn btn-primary">
          {t('notFound.btnLabel')}
        </a>
      </div>
    </div>
  )
}
