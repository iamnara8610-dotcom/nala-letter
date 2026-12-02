import { useEffect } from 'react';
import { site } from '../config/site';

/** 브라우저 탭 제목과 설명을 페이지마다 바꿔줍니다 */
export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.titleKo}` : `${site.titleKo} — ${site.title}`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', description || site.description);
  }, [title, description]);
}
