/// <reference types="node" />
import assert from "node:assert/strict"
import { clearFailureCookie, FAILURE_COOKIE, loginEntry, parseFailureCookie } from "./login.ts"

assert.deepEqual(loginEntry(true, true), {
  showGithub: true,
  showPassword: true,
  showDivider: true,
  locked: false,
})
assert.deepEqual(loginEntry(true, false), {
  showGithub: true,
  showPassword: false,
  showDivider: false,
  locked: false,
})
assert.deepEqual(loginEntry(false, true), {
  showGithub: false,
  showPassword: true,
  showDivider: false,
  locked: false,
})
assert.deepEqual(loginEntry(false, false), {
  showGithub: false,
  showPassword: false,
  showDivider: false,
  locked: true,
})

assert.equal(parseFailureCookie(""), "")
assert.equal(parseFailureCookie(`other=1; ${FAILURE_COOKIE}=%E7%99%BB%E5%BD%95%E5%A4%B1%E8%B4%A5`), "登录失败")
assert.equal(parseFailureCookie(`${FAILURE_COOKIE}=%E0%A4%A`), "")

assert.equal(clearFailureCookie("/admin", false), `${FAILURE_COOKIE}=; Path=/admin; Max-Age=0`)
assert.equal(
  clearFailureCookie("/monitor/admin", true),
  `${FAILURE_COOKIE}=; Path=/monitor/admin; Max-Age=0; Secure`,
)
console.log("login entry visibility and failure cookie checks passed")
