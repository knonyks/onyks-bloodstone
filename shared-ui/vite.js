import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * Vite plugin that every host of @onyks/shared-ui (frontend, app) adds to its config.
 *
 * - `@onyks-web-ui/<file>` points to onyks-web-ui's dist folder. Its package.json
 *   `exports` does not expose assets such as logo.png, so they cannot be imported directly.
 */
export function sharedUi()
{
    const onyksWebUiDist = dirname(fileURLToPath(import.meta.resolve('onyks-web-ui')))

    return {
        name: 'onyks-shared-ui',
        config: () => ({
            resolve: {
                alias: {
                    '@onyks-web-ui': onyksWebUiDist,
                },
            },
        }),
    }
}
