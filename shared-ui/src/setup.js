import { i18n, setLanguage, getPreferredLocale } from './utils/localization'
import { setRouter } from './router'

export function setupBloodstone(app, router)
{
    if (router)
    {
        setRouter(router)
    }
    app.use(i18n)
    setLanguage(getPreferredLocale())
}