import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'


export function useThemeSelector()
{
    const { t } = useI18n()

    const themes = [
        'dark',
        'light',
        'blue',
        'green',
        'pink',
    ]

    const theme = ref('dark')

    const setTheme = (value) =>
    {
        theme.value = value
        localStorage.setItem('theme', value)
        document.documentElement.dataset.onyksTheme = value
    }

    const getTheme = () =>
    {
        return theme.value
    }

    onMounted(() =>
    {
        const savedTheme = localStorage.getItem('theme')
        const initialTheme = themes.includes(savedTheme) ? savedTheme : 'dark'
        setTheme(initialTheme)
    })

    const change = (e) =>
    {
        setTheme(e.detail.value)
    }

    return { themes, theme, setTheme, getTheme, change }
}