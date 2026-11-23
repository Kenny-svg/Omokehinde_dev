export const previewHosts = new Set([
  "fundall.io",
  "www.fundall.io",
  "beyondpkg.com",
  "www.beyondpkg.com",
  "qiniruk.manaknightdigital.com",
  "abiola-smoky.vercel.app",
  "flareramp.vercel.app",
  "local-dao-seven.vercel.app",
]);

export function allowedUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || !previewHosts.has(url.hostname)) return null;
    return url;
  } catch {
    return null;
  }
}

export function screenWidth(value: string | null) {
  const width = Number(value);
  if (!Number.isInteger(width) || width < 320 || width > 2560) return null;
  return width;
}

function resolveAgainst(value: string, page: URL) {
  try {
    if (
      value.startsWith("#") ||
      value.startsWith("data:") ||
      value.startsWith("blob:") ||
      value.startsWith("javascript:") ||
      value.startsWith("mailto:") ||
      value.startsWith("tel:")
    ) {
      return null;
    }
    return new URL(value, page);
  } catch {
    return null;
  }
}

export function filePath(value: string, page: URL) {
  const absolute = resolveAgainst(value, page);
  if (!absolute || !previewHosts.has(absolute.hostname)) return value;
  return `/preview/file/${absolute.hostname}${absolute.pathname}${absolute.search}${absolute.hash}`;
}

export function pagePath(value: string, page: URL, width: number | null) {
  const absolute = resolveAgainst(value, page);
  if (!absolute || !previewHosts.has(absolute.hostname)) return value;
  const target = `${absolute.origin}${absolute.pathname}${absolute.search}${absolute.hash}`;
  return `/preview?url=${encodeURIComponent(target)}${width ? `&w=${width}` : ""}`;
}

function rewriteQuoted(tag: string, attr: string, map: (value: string) => string) {
  const pattern = new RegExp(`\\s${attr}=("[^"]*"|'[^']*')`, "i");
  return tag.replace(pattern, (_match, quoted: string) => {
    const quote = quoted[0];
    const value = quoted.slice(1, -1);
    return ` ${attr}=${quote}${map(value)}${quote}`;
  });
}

export function rewriteCss(css: string, host: string) {
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (full, _quote: string, raw: string) => {
    const value = raw.trim();
    if (
      !value ||
      value.startsWith("data:") ||
      value.startsWith("#") ||
      value.startsWith("/preview/")
    ) {
      return full;
    }
    if (value.startsWith("/")) {
      return `url("/preview/file/${host}${value}")`;
    }
    if (value.startsWith(`https://${host}/`) || value.startsWith(`http://${host}/`)) {
      const path = value.replace(/^https?:\/\/[^/]+/, "");
      return `url("/preview/file/${host}${path}")`;
    }
    return full;
  });
}

export function rewriteScript(source: string, host: string) {
  const prefix = `/preview/file/${host}`;
  return source
    .replaceAll(`"/_next/`, `"${prefix}/_next/`)
    .replaceAll(`'/_next/`, `'${prefix}/_next/`)
    .replaceAll(`"/assets/`, `"${prefix}/assets/`)
    .replaceAll(`'/assets/`, `'${prefix}/assets/`);
}

export function rewriteHtml(html: string, page: URL, width: number | null) {
  let next = html
    .replace(/<meta[^>]+http-equiv=["']content-security-policy["'][^>]*>/gi, "")
    .replace(/<meta[^>]+name=["']viewport["'][^>]*>/gi, "")
    .replace(/<base\b[^>]*>/gi, "")
    .replace(/\sintegrity=("[^"]*"|'[^']*')/gi, "");

  next = next.replace(/<(script|img|source|video|audio|iframe|embed)\b[^>]*>/gi, (tag) => {
    let rewritten = rewriteQuoted(tag, "src", (value) => filePath(value, page));
    rewritten = rewriteQuoted(rewritten, "poster", (value) => filePath(value, page));
    return rewritten;
  });

  next = next.replace(/<link\b[^>]*>/gi, (tag) =>
    rewriteQuoted(tag, "href", (value) => filePath(value, page)),
  );

  next = next.replace(/<a\b[^>]*>/gi, (tag) =>
    rewriteQuoted(tag, "href", (value) => pagePath(value, page, width)),
  );

  next = next.replace(/\ssrcset=("[^"]*"|'[^']*')/gi, (_match, quoted: string) => {
    const quote = quoted[0];
    const value = quoted.slice(1, -1);
    const mapped = value
      .split(",")
      .map((part) => {
        const bits = part.trim().split(/\s+/);
        if (bits[0]) bits[0] = filePath(bits[0], page);
        return bits.join(" ");
      })
      .join(", ");
    return ` srcset=${quote}${mapped}${quote}`;
  });

  next = next.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, (block) => rewriteCss(block, page.hostname));

  const viewport = width
    ? `<meta name="viewport" content="width=${width}, initial-scale=1, viewport-fit=cover">`
    : "";
  const route = `${page.pathname}${page.search}`;

  return next.replace(
    /<head([^>]*)>/i,
    `<head$1>${previewBridge(page.hostname, width, route)}${viewport}`,
  );
}

export function previewBridge(host: string, width: number | null, route: string) {
  return `<script>(function(){var host=${JSON.stringify(host)};var w=${width ?? "null"};var route=${JSON.stringify(route)};try{if(route&&location.pathname.indexOf("/preview")===0)history.replaceState(null,"",route)}catch(e){}if(navigator.serviceWorker){navigator.serviceWorker.register=function(){return Promise.resolve({installing:null,waiting:null,active:null,update:function(){return Promise.resolve()},unregister:function(){return Promise.resolve(true)}})}}function fileUrl(url){if(!url||typeof url!=="string")return url;if(url.charAt(0)==="#"||url.indexOf("data:")===0||url.indexOf("blob:")===0||url.indexOf("javascript:")===0||url.indexOf("mailto:")===0)return url;try{var u=new URL(url,location.href);if(u.origin===location.origin&&u.pathname.indexOf("/preview")===0)return url;if(u.origin===location.origin||u.hostname===host)return "/preview/file/"+host+u.pathname+u.search+u.hash}catch(e){}return url}function pageUrl(url){if(!url||typeof url!=="string")return url;if(url.charAt(0)==="#"||url.indexOf("mailto:")===0||url.indexOf("tel:")===0||url.indexOf("javascript:")===0)return url;try{var u=new URL(url,location.href);if(u.origin===location.origin&&u.pathname.indexOf("/preview")===0)return url;if(u.hostname!==host&&u.origin!==location.origin)return url;var abs="https://"+host+u.pathname+u.search+u.hash;return "/preview?url="+encodeURIComponent(abs)+(w?"&w="+w:"")}catch(e){}return url}var origFetch=window.fetch;if(origFetch){window.fetch=function(input,init){try{if(typeof input==="string")input=fileUrl(input);else if(input&&typeof input.url==="string"){var mapped=fileUrl(input.url);if(mapped!==input.url)input=new Request(mapped,input)}}catch(e){}return origFetch.call(this,input,init)}}var origOpen=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(){var args=Array.prototype.slice.call(arguments);if(typeof args[1]==="string")args[1]=fileUrl(args[1]);return origOpen.apply(this,args)};function patchProp(proto,prop,map){var desc=Object.getOwnPropertyDescriptor(proto,prop);if(!desc||!desc.set||!desc.get)return;Object.defineProperty(proto,prop,{configurable:true,enumerable:desc.enumerable,get:function(){return desc.get.call(this)},set:function(value){desc.set.call(this,map(String(value)))}})}patchProp(HTMLScriptElement.prototype,"src",fileUrl);patchProp(HTMLImageElement.prototype,"src",fileUrl);if(window.HTMLSourceElement)patchProp(HTMLSourceElement.prototype,"src",fileUrl);patchProp(HTMLIFrameElement.prototype,"src",fileUrl);patchProp(HTMLLinkElement.prototype,"href",fileUrl);patchProp(HTMLAnchorElement.prototype,"href",pageUrl);var origSet=Element.prototype.setAttribute;Element.prototype.setAttribute=function(name,value){var n=String(name).toLowerCase();if(typeof value==="string"&&(n==="src"||n==="href"||n==="poster")){var tag=this.tagName;value=(tag==="A"||tag==="AREA")?pageUrl(value):fileUrl(value)}return origSet.call(this,name,value)};if(w){var content="width="+w+", initial-scale=1, viewport-fit=cover";var locking=false;var lock=function(){if(locking||!document.head)return;locking=true;var list=document.querySelectorAll('meta[name="viewport"]');if(!list.length){var meta=document.createElement("meta");meta.setAttribute("name","viewport");meta.setAttribute("content",content);document.head.appendChild(meta)}else{for(var i=0;i<list.length;i++){if(list[i].getAttribute("content")!==content)list[i].setAttribute("content",content)}}locking=false};lock();new MutationObserver(lock).observe(document.head,{childList:true,subtree:true,attributes:true,attributeFilter:["content"]})}document.addEventListener("click",function(event){var node=event.target;var anchor=node&&node.closest&&node.closest("a[href]");if(!anchor)return;var dest=pageUrl(anchor.getAttribute("href")||"");if(!dest||dest.indexOf("/preview?url=")!==0)return;event.preventDefault();event.stopPropagation();location.assign(dest)},true)})();</script>`;
}
