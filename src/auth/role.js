const ROLE_KEY = 'cvp_role_v1'

export function getRole() {
  if (typeof window === 'undefined') return 'volunteer'
  return window.localStorage.getItem(ROLE_KEY) || 'volunteer'
}

export function setRole(role) {
  window.localStorage.setItem(ROLE_KEY, role)
}

export function isAdmin() {
  return getRole() === 'admin'
}

