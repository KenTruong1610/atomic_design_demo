// components/templates/home/home.js
class TemplateHome {
    constructor(products = [], cartItems = []) {
        this.products = products;
        this.cartItems = cartItems;
        this.components = {};
    }

    render() {
        const template = document.createElement('div');
        template.className = 'template-home';
        
        // Header
        this.components.header = OrganismHeader.create(
            (searchTerm) => this.handleSearch(searchTerm),
            () => this.handleCartClick(),
            this.cartItems.length
        );
        
        // Newsletter
        this.components.newsletter = OrganismNewsletter.create(
            (email) => this.handleSubscribe(email)
        );
        
        // Product Grid
        this.components.productGrid = OrganismProductGrid.create(
            this.products,
            (product) => this.handleAddToCart(product),
            (product) => this.handleViewDetails(product)
        );
        
        // Footer
        this.components.footer = OrganismFooter.create();
        
        // Assemble template
        template.appendChild(this.components.header);
        template.appendChild(this.components.newsletter);
        template.appendChild(this.components.productGrid);
        template.appendChild(this.components.footer);
        
        return template;
    }

    handleSearch(searchTerm) {
        const filtered = this.products.filter(p => 
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        if (filtered.length === 0) {
            alert('Không tìm thấy sản phẩm nào!');
        } else {
            this.updateProductGrid(filtered);
        }
    }

    handleCartClick() {
        if (this.cartItems.length === 0) {
            alert('Giỏ hàng trống!');
        } else {
            let message = 'Giỏ hàng của bạn:\n';
            this.cartItems.forEach(item => {
                message += `- ${item.name}: $${item.price}\n`;
            });
            alert(message);
        }
    }

    handleAddToCart(product) {
        this.cartItems.push(product);
        alert(`Đã thêm ${product.name} vào giỏ hàng!`);
        // Update header cart count
        if (this.components.header) {
            this.components.header.updateCartCount(this.cartItems.length);
        }
    }

    handleViewDetails(product) {
        alert(`Chi tiết sản phẩm:\nTên: ${product.name}\nGiá: $${product.price}\nMô tả: ${product.description}`);
    }

    handleSubscribe(email) {
        if (email && email.includes('@')) {
            alert(`Cảm ơn bạn ${email} đã đăng ký nhận tin!`);
        } else {
            alert('Vui lòng nhập email hợp lệ!');
        }
    }

    updateProductGrid(filteredProducts) {
        // Remove old grid
        const oldGrid = this.template.querySelector('.organism-product-grid');
        if (oldGrid) {
            oldGrid.remove();
        }
        
        // Create new grid
        const newGrid = OrganismProductGrid.create(
            filteredProducts,
            (product) => this.handleAddToCart(product),
            (product) => this.handleViewDetails(product)
        );
        
        // Insert after newsletter
        const newsletter = this.template.querySelector('.organism-newsletter');
        newsletter.insertAdjacentElement('afterend', newGrid);
    }

    static create(products, cartItems) {
        const instance = new TemplateHome(products, cartItems);
        return instance.render();
    }
}