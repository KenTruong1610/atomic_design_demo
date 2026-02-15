// components/atoms/input/input.js
class AtomInput {
    constructor(type = 'text', placeholder = '', value = '', onChange = null) {
        this.type = type;
        this.placeholder = placeholder;
        this.value = value;
        this.onChange = onChange;
    }

    render() {
        const input = document.createElement('input');
        input.className = 'atom-input';
        input.type = this.type;
        input.placeholder = this.placeholder;
        input.value = this.value;
        
        if (this.onChange) {
            input.addEventListener('change', (e) => this.onChange(e.target.value));
        }
        
        return input;
    }

    static create(type, placeholder, value, onChange) {
        const instance = new AtomInput(type, placeholder, value, onChange);
        return instance.render();
    }
}