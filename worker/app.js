import api from './index.js';
import { renderAppHtml } from './template.js';
import { ASSET_MAP } from './assets.js';

const html = renderAppHtml();

export default {
  fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api') {
      return api
        .fetch(request, env)
        .catch(() =>
          Response.json(
            { error: '서버 처리에 실패했어요. 저장 여부를 확인해 주세요.' },
            { status: 500 }
          )
        );
    }
    if (request.method === 'GET' && Object.hasOwn(ASSET_MAP, pathname)) {
      return new Response(ASSET_MAP[pathname], {
        headers: {
          'Content-Type': 'image/webp',
          'Cache-Control': 'public, max-age=86400',
          'X-Content-Type-Options': 'nosniff'
        }
      });
    }
    return new Response(html, {
      headers: {
        'Content-Type': 'text/html;charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'no-referrer',
        'X-Robots-Tag': 'noindex'
      }
    });
  }
};