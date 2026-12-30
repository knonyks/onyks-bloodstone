import { createI18n } from 'vue-i18n'
import en from './languages/en_GB.json'
import pl from './languages/pl_PL.json'

export const SUPPORT_LOCALES = ['pl-PL', 'en-GB']
export const DEFAULT_LOCALE = 'en-GB'

const BASE_LOCALES = 
{
    pl: 'pl-PL',
    en: 'en-GB'
}

function normalizeLocale(locale)
{
    if (!locale)
    {
        return null
    }

    if (SUPPORT_LOCALES.includes(locale))
    {
        return locale
    }

    const baseLang = locale.split('-')[0].toLowerCase()
    return BASE_LOCALES[baseLang] ?? null
}

export function setLanguage(locale)
{
    locale = normalizeLocale(locale) ?? DEFAULT_LOCALE

    i18n.global.locale.value = locale

    if (typeof document !== 'undefined')
    {
        document.documentElement.setAttribute('lang', locale)
    }

    if (typeof localStorage !== 'undefined')
    {
        localStorage.setItem('lang', locale)
    }
    console.log('xxx')
}

export function getPreferredLocale()
{
    const saved_locale = typeof localStorage !== 'undefined'
        ? localStorage.getItem('lang')
        : null

    const normalized_saved = normalizeLocale(saved_locale)
    if (normalized_saved)
    {
        return normalized_saved
    }

    const browser_locales = typeof navigator !== 'undefined'
        ? (navigator.languages?.length ? navigator.languages : [navigator.language])
        : []

    for (const browser_locale of browser_locales)
    {
        const locale = normalizeLocale(browser_locale)
        if (locale)
        {
            return locale
        }
    }

    return DEFAULT_LOCALE
}

function polishPluralizationRule(choice)
{
    if (choice === 0)
    {
        return 0
    }

    if (choice === 1)
    {
        return 1
    }

    const teen = choice % 100 > 10 && choice % 100 < 20
    if (!teen && choice % 10 >= 2 && choice % 10 <= 4)
    {
        return 2
    }

    return 3
}

const datetimeFormats = 
{
    'en-GB': 
    {
        short: 
        {
            year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false
        },
        long: 
        {
            year: 'numeric', month: 'long', day: 'numeric', weekday: 'long', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false
        }
    },
    'pl-PL': 
    {
        short: 
        {
            year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false
        },
        long: 
        {
            year: 'numeric', month: 'long', day: 'numeric', weekday: 'long', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false
        }
    }
}

export const i18n = createI18n(
{
    legacy: false,
    locale: getPreferredLocale(),
    fallbackLocale: DEFAULT_LOCALE,
    pluralRules: {
        'pl-PL': polishPluralizationRule
    },
    messages: {
        'en-GB': en,
        'pl-PL': pl
    },
    datetimeFormats
})
