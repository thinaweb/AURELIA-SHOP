import { ref, watch } from 'vue'

const isDark = ref(false)
let initialized = false

export function useDarkMode() {
    if (!initialized) {
        initialized = true

        let saved = null
        try { saved = localStorage.getItem('theme') } catch { }

        isDark.value = saved
            ? saved === 'dark'
            : window.matchMedia('(prefers-color-scheme: dark)').matches

        watch(
            isDark,
            (value) => {
                document.documentElement.classList.toggle('dark', value)
                try { localStorage.setItem('theme', value ? 'dark' : 'light') } catch { }
            },
            { immediate: true }
        )
    }

    const toggle = () => { isDark.value = !isDark.value }

    return { isDark, toggle }
}