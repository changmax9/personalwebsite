'use strict';

/**
 * Safe CJK punctuation compression (adapted from hexo-theme-mashiro's transpunc.js).
 * Runs after Markdown/HTML rendering and skips code, pre, script, style, and KaTeX spans
 * so HTML attributes, code blocks, and math formulas are never corrupted.
 */
function compressPunctuationInText(text) {
  if (!/[，；！：、？（）《》「」『』【】。〈〉“”]/.test(text)) {
    return text;
  }
  return text
    .replace(/([，；！：、？）》」』】（《「『【。〈〉“”]+)/g, '<span class="bd-box">$1</span>')
    .replace(/(，|；|！|：|、|？|）|》|」|』|。|〉|】|”)/g, '<span class="bd bd-beg"><span class="bd-inner">$1</span></span>')
    .replace(/(（|《|「|『|【|〈|“)/g, '<span class="bd bd-end"><span class="bd-inner">$1</span></span>');
}

function processHtml(html) {
  if (typeof html !== 'string' || !html) return html;

  const skipStack = [];
  const skipTags = new Set(['code', 'pre', 'script', 'style', 'svg', 'math', 'textarea']);
  let katexDepth = 0;

  return html.replace(/(<[^>]+>)|([^<]+)/g, (match, tag, text) => {
    if (tag) {
      const openMatch = /^<([a-zA-Z0-9-]+)([\s\S]*?)(\/?)>$/.exec(tag);
      const closeMatch = /^<\/([a-zA-Z0-9-]+)\s*>$/.exec(tag);

      if (openMatch && !openMatch[3]) {
        const tagName = openMatch[1].toLowerCase();
        const attrs = openMatch[2] || '';
        if (skipTags.has(tagName)) {
          skipStack.push(tagName);
        }
        if (katexDepth > 0 || /\bclass\s*=\s*["'][^"']*\bkatex\b/.test(attrs)) {
          katexDepth++;
        }
      } else if (closeMatch) {
        const tagName = closeMatch[1].toLowerCase();
        if (skipStack.length && skipStack[skipStack.length - 1] === tagName) {
          skipStack.pop();
        }
        if (katexDepth > 0) {
          katexDepth--;
        }
      }
      return tag;
    }

    if (skipStack.length > 0 || katexDepth > 0) {
      return text;
    }
    return compressPunctuationInText(text);
  });
}

hexo.extend.filter.register('after_post_render', function (data) {
  const themeCfg = hexo.theme.config || {};
  if (themeCfg.biaodian && themeCfg.biaodian.enable === false) {
    return data;
  }
  if (data.content) {
    data.content = processHtml(data.content);
  }
  if (data.excerpt) {
    data.excerpt = processHtml(data.excerpt);
  }
  return data;
});
