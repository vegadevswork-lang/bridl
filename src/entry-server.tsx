import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { Theme } from '@astryxdesign/core/theme';
import { themes, defaultThemeSlug } from './astryx-themes';
import { App } from './App';
import { ALL_STATIC_ROUTES, getRouteMeta } from './lib/seo';

export { ALL_STATIC_ROUTES };

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <Theme theme={themes[defaultThemeSlug]}>
        <App initialPath={url} />
      </Theme>
    </StrictMode>,
  );
  const meta = getRouteMeta(url);
  return { html, meta };
}
