export const FAILURE_COOKIE = "monitor_login_error"

export type LoginEntry = {
  showGithub: boolean
  showPassword: boolean
  showDivider: boolean
  locked: boolean
}

export function loginEntry(github: boolean, passwordLogin: boolean): LoginEntry {
  return {
    showGithub: github,
    showPassword: passwordLogin,
    showDivider: github && passwordLogin,
    locked: !github && !passwordLogin,
  }
}

export function parseFailureCookie(cookieHeader: string): string {
  const entry = cookieHeader.split("; ").find((c) => c.startsWith(`${FAILURE_COOKIE}=`))
  if (!entry) return ""
  try {
    return decodeURIComponent(entry.slice(FAILURE_COOKIE.length + 1))
  } catch {
    return ""
  }
}

export function clearFailureCookie(adminBasePath: string, secure: boolean): string {
  return `${FAILURE_COOKIE}=; Path=${adminBasePath}; Max-Age=0${secure ? "; Secure" : ""}`
}
