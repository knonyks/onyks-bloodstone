import { i18n } from './utils/localization'
import { set_router } from './router'

export function setup_bloodstone(app, { router } = {})
{
    if (router)
    {
        set_router(router)
    }
    app.use(i18n)
}