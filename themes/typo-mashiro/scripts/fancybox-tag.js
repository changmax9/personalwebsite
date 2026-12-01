'use strict';

/**
 * Compatibility tag preserved from hexo-theme-mashiro:
 *   {% fancybox /path/to/image [/path/to/thumbnail] [caption] %}
 */
const rUrl = /^((?:https?:)?\/\/|\/)/;

hexo.extend.tag.register('fancybox', function (args) {
  const original = args.shift();
  let thumbnail = '';

  if (args.length && rUrl.test(args[0])) {
    thumbnail = args.shift();
  }

  const title = args.join(' ');
  const safeTitle = title.replace(/"/g, '&quot;');

  return `<figure class="article-figure">
    <a class="lightbox-trigger" href="${original}" data-caption="${safeTitle}">
      <img src="${thumbnail || original}" alt="${safeTitle}" loading="lazy">
    </a>
    ${title ? `<figcaption class="caption">${title}</figcaption>` : ''}
  </figure>`;
});
