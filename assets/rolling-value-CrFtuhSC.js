import{r}from"./rolldown-runtime-BLXQ4ufn.js";import{St as t,it as n,ot as e,st as i}from"./index-jwA6a1sQ.js";var a=r(t(),1);function o(r,...t){let[n,e]=a.useState(r),[i,o]=a.useState(t.length>0?t[0]:null);return Object.is(r,n)||(o(n),e(r)),i}var s={name:`footprints`,size:24,node:[[`path`,{d:`M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0`,key:`1vh1yy`}],[`path`,{d:`M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0`,key:`daeax6`}],[`path`,{d:`M16 17h4`,key:`1dejxt`}],[`path`,{d:`M4 13h4`,key:`1bwh8b`}]]};s.node;var c=n(s),l=e(),u=`
@keyframes rolling-value-roll-up {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(-1em);
  }
}

@keyframes rolling-value-roll-down {
  from {
    transform: translateY(-1em);
  }
  to {
    transform: translateY(0);
  }
}

[data-slot='rolling-value-column'][data-direction='up'] {
  animation: rolling-value-roll-up 180ms ease-out forwards;
}

[data-slot='rolling-value-column'][data-direction='down'] {
  animation: rolling-value-roll-down 180ms ease-out forwards;
}

@media (prefers-reduced-motion: reduce) {
  [data-slot='rolling-value-column'][data-direction='up'] {
    animation: none;
    transform: translateY(-1em);
  }

  [data-slot='rolling-value-column'][data-direction='down'] {
    animation: none;
    transform: translateY(0);
  }
}
`;function d({previous:r,current:t,up:n}){return l.jsxs(`div`,{"data-slot":`rolling-value-column`,"data-direction":n?`up`:`down`,className:`flex flex-col`,children:[l.jsx(`span`,{className:`h-[1em] text-right leading-none whitespace-nowrap`,children:n?r:t}),l.jsx(`span`,{className:`h-[1em] text-right leading-none whitespace-nowrap`,children:n?t:r})]},String(t))}var f={default:`text-foreground`,muted:`text-muted-foreground`,primary:`text-primary`};function p({value:r,placeholder:t,tone:n=`default`,className:e}){let a=o(r),s=r===0&&t?t:r,c=a===0&&t?t:a,p=typeof s==`string`;return l.jsxs(l.Fragment,{children:[l.jsx(`style`,{href:`rolling-value`,precedence:`default`,children:u}),l.jsx(`span`,{className:i(`inline-flex h-[1em] overflow-hidden leading-none font-bold tabular-nums`,f[n],e),children:p||c===null||c===s?s:l.jsx(d,{previous:c,current:s,up:typeof c==`string`||typeof s==`number`&&s>c})})]})}export{c as n,p as t};