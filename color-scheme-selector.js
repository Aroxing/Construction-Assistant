// Color Scheme Selector
class ColorSchemeSelector {
    constructor() {
        this.themes = ['light', 'dark', 'corporate', 'slate', 'navy'];
        this.currentTheme = this.getStoredTheme() || 'light';
        this.init();
    }

    init() {
        // Apply stored theme
        this.applyTheme(this.currentTheme);
        
        // Create selector UI
        this.createSelector();
        
        // Listen for theme changes
        this.setupEventListeners();
        
        // Setup keyboard shortcut
        this.setupKeyboardShortcut();
    }

    getStoredTheme() {
        return localStorage.getItem('colorScheme') || 'light';
    }

    storeTheme(theme) {
        localStorage.setItem('colorScheme', theme);
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.currentTheme = theme;
        this.storeTheme(theme);
        this.updateActiveButton();
    }

    createSelector() {
        // Check if selector already exists
        if (document.getElementById('colorSchemeSelector')) {
            return;
        }

        const selector = document.createElement('div');
        selector.id = 'colorSchemeSelector';
        selector.className = 'color-scheme-selector hidden';
        selector.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                <span style="font-size: 0.75rem; color: var(--text-secondary); font-weight: 500;">Theme:</span>
                <button data-theme="light" class="theme-btn" title="Light - Professional Neutral">
                    <span class="color-scheme-preview" style="background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 50%, #0d6efd 100%);"></span>
                </button>
                <button data-theme="dark" class="theme-btn" title="Dark - Professional Dark Mode">
                    <span class="color-scheme-preview" style="background: linear-gradient(135deg, #1a1d29 0%, #252936 50%, #4dabf7 100%);"></span>
                </button>
                <button data-theme="corporate" class="theme-btn" title="Corporate - Business Blue">
                    <span class="color-scheme-preview" style="background: linear-gradient(135deg, #f5f7fa 0%, #ffffff 50%, #1e40af 100%);"></span>
                </button>
                <button data-theme="slate" class="theme-btn" title="Slate - Monochrome Professional">
                    <span class="color-scheme-preview" style="background: linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #475569 100%);"></span>
                </button>
                <button data-theme="navy" class="theme-btn" title="Navy - Executive Professional">
                    <span class="color-scheme-preview" style="background: linear-gradient(135deg, #f1f5f9 0%, #ffffff 50%, #1e3a8a 100%);"></span>
                </button>
            </div>
        `;
        document.body.appendChild(selector);
    }

    setupEventListeners() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.theme-btn')) {
                const button = e.target.closest('.theme-btn');
                const theme = button.getAttribute('data-theme');
                if (theme && this.themes.includes(theme)) {
                    this.applyTheme(theme);
                }
            }
        });
    }

    updateActiveButton() {
        const buttons = document.querySelectorAll('.theme-btn');
        buttons.forEach(btn => {
            const theme = btn.getAttribute('data-theme');
            if (theme === this.currentTheme) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    setupKeyboardShortcut() {
        document.addEventListener('keydown', (e) => {
            // Press 't' to toggle theme selector (only if not typing in input/textarea)
            if (e.key === 't' || e.key === 'T') {
                const activeElement = document.activeElement;
                const isInputFocused = activeElement && (
                    activeElement.tagName === 'INPUT' ||
                    activeElement.tagName === 'TEXTAREA' ||
                    activeElement.isContentEditable
                );

                // Only toggle if not typing in an input field
                if (!isInputFocused) {
                    e.preventDefault();
                    this.toggleSelector();
                }
            }
        });
    }

    toggleSelector() {
        const selector = document.getElementById('colorSchemeSelector');
        if (selector) {
            selector.classList.toggle('hidden');
        }
    }
}

// Initialize color scheme selector when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new ColorSchemeSelector();
    });
} else {
    new ColorSchemeSelector();
}

