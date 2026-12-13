export function ThemeScript() {
    // Runs synchronously in <head> before first paint (FOUC prevention).
    // Resolution order for theme: persisted manual override ("gheras_theme") →
    // OS preference (prefers-color-scheme) → light.
    // Gender: persisted manual override ("gheras_gender") → female (default).
    const code = `(function(){try{var t=localStorage.getItem("gheras_theme");var d=t?t==="dark":window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d);}catch(e){}})();(function(){try{if(localStorage.getItem("gheras_gender")==="male"){document.documentElement.classList.add("male");}}catch(e){}})();`;
    return <script dangerouslySetInnerHTML={{ __html: code }} />;
}