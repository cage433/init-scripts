// Finicky routes each link to a browser. Brave stays the default.
//
// Zendesk and Claude both sign in through Microsoft Entra, whose company-Mac check
// needs the device key that only allow-listed browsers can reach (Brave's Team ID
// is not on the list: brave-browser issue 47101). So those sign-ins go to Safari.
//
// Finicky only sees links opened from other apps, not redirects inside a browser:
// a sign-in that starts from a page already open in Brave stays in Brave.

// Claude's sign-in: Claude Code's `/login` opens an /oauth/authorize page, which
// leads on to sso.claude.com, then WorkOS, then Microsoft.
const claudeSignIn = (url) =>
  (["claude.ai", "claude.com", "platform.claude.com"].includes(url.host) &&
    url.pathname.includes("/oauth/authorize")) ||
  url.host === "sso.claude.com" ||
  (url.host === "api.workos.com" && url.pathname.startsWith("/sso/"));

export default {
  defaultBrowser: "Brave Browser",
  handlers: [
    {
      match: (url) =>
        url.host === "zendesk.com" ||
        url.host.endsWith(".zendesk.com") ||
        url.host === "login.microsoftonline.com" ||
        claudeSignIn(url),
      browser: "Safari",
    },
  ],
};
