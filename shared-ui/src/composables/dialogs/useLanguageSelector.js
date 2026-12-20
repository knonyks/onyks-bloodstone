import { useI18n } from 'vue-i18n'
import { PL, GB } from 'country-flag-icons/string/3x2'
import { set_language } from '../../utils/localization'

export function useLanguageSelector()
{
    const { locale } = useI18n({ useScope: 'global' })

    const languages = [
        ['pl-PL', 'Polski', PL],
        ['en-GB', 'English', GB]
    ]

    const change = (e) =>
    {
        set_language(e.detail.value)
    }

    return { languages, locale, change }
}
