// components/organisms/header/header.js
class OrganismHeader {
    constructor(onSearch, onCartClick, cartCount = 0) {
        this.onSearch = onSearch;
        this.onCartClick = onCartClick;
        this.cartCount = cartCount;
    }

    render() {
        const header = document.createElement('header');
        header.className = 'organism-header';
        
        // Logo section
        const logoSection = document.createElement('div');
        logoSection.className = 'logo-section';
        
        // Icon using AtomIcon
        const logoIcon = AtomIcon.create('home', 'medium', 'primary');
        logoSection.appendChild(logoIcon);
        
        const title = document.createElement('h2');
        title.className = 'atom-heading atom-heading--h2';
        title.textContent = 'Atomic Shop';
        logoSection.appendChild(title);
        
        // Search box using Molecule
        const searchBox = MoleculeSearchBox.create(
            (value) => this.onSearch && this.onSearch(value),
            'Tìm kiếm sản phẩm...'
        );
        
        // Cart section
        const cartSection = document.createElement('div');
        cartSection.className = 'cart-section';
        
        const cartIcon = AtomIcon.create('cart', 'medium', 'secondary', () => {
            this.onCartClick && this.onCartClick();
        });
        
        const cartBtn = document.createElement('button');
        cartBtn.className = 'atom-btn atom-btn--secondary';
        cartBtn.innerHTML = `Giỏ hàng <span class="cart-count">${this.cartCount}</span>`;
        cartBtn.addEventListener('click', () => this.onCartClick && this.onCartClick());
        
        cartSection.appendChild(cartIcon);
        cartSection.appendChild(cartBtn);
        
        // Assemble header
        header.appendChild(logoSection);
        header.appendChild(searchBox);
        header.appendChild(cartSection);
        
        return header;
    }

    updateCartCount(count) {
        const cartCount = this.element.querySelector('.cart-count');
        if (cartCount) {
            cartCount.textContent = count;
        }
    }

    static create(onSearch, onCartClick, cartCount) {
        const instance = new OrganismHeader(onSearch, onCartClick, cartCount);
        return instance.render();
    }
}