import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    isNavScrolled: false,
    isMobileMenuOpen: false,
    activeNavItem: 'Home',
  }),
  actions: {
    setNavScrolled(value) {
      this.isNavScrolled = value
    },
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen
    },
    closeMobileMenu() {
      this.isMobileMenuOpen = false
    },
    setActiveNavItem(item) {
      this.activeNavItem = item
    },
  },
})
