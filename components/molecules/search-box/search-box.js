// components/molecules/search-box/search-box.js
class MoleculeSearchBox {
    constructor(onSearch, placeholder = 'Tìm kiếm...') {
        this.onSearch = onSearch;
        this.placeholder = placeholder;
        this.input = null;
    }

    handleSearch() {
        if (this.onSearch && this.input) {
            this.onSearch(this.input.value);
        }
    }

    render() {
        const container = document.createElement('div');
        container.className = 'molecule-search-box';
        
        // Create input using Atom
        this.input = document.createElement('input');
        this.input.className = 'atom-input';
        this.input.type = 'text';
        this.input.placeholder = this.placeholder;
        
        // Create button using Atom
        const searchBtn = document.createElement('button');
        searchBtn.className = 'atom-btn atom-btn--primary';
        searchBtn.textContent = 'Tìm';
        searchBtn.addEventListener('click', () => this.handleSearch());
        
        // Add enter key support
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });
        
        container.appendChild(this.input);
        container.appendChild(searchBtn);
        
        return container;
    }

    static create(onSearch, placeholder) {
        const instance = new MoleculeSearchBox(onSearch, placeholder);
        return instance.render();
    }
}