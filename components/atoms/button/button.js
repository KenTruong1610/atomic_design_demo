// components/atoms/button/button.js
class AtomButton {
    constructor(variant = 'primary', text = 'Button', onClick = null) {
        this.variant = variant;
        this.text = text;
        this.onClick = onClick;
    }

    render() {
        const button = document.createElement('button');
        button.className = `atom-btn atom-btn--${this.variant}`;
        button.textContent = this.text;
        
        if (this.onClick) {
            button.addEventListener('click', this.onClick);
        }
        
        return button;
    }

    static create(variant, text, onClick) {
        const instance = new AtomButton(variant, text, onClick);
        return instance.render();
    }
}