// components/organisms/product-card/product-card.js
class OrganismProductCard {
    constructor(product, onAddToCart, onViewDetails) {
        this.product = product;
        this.onAddToCart = onAddToCart;
        this.onViewDetails = onViewDetails;
    }

    render() {
        const card = document.createElement('div');
        card.className = 'organism-product-card';
        card.dataset.productId = this.product.id;
        
        // Image
        const img = document.createElement('img');
        img.className = 'atom-image';
        img.src = this.product.image;
        img.alt = this.product.name;
        
        // Product info molecule
        const infoDiv = document.createElement('div');
        infoDiv.className = 'molecule-product-info';
        
        const title = document.createElement('h3');
        title.className = 'atom-heading atom-heading--h3';
        title.textContent = this.product.name;
        
        const desc = document.createElement('p');
        desc.className = 'atom-text';
        desc.textContent = this.product.description;
        
        const price = document.createElement('p');
        price.className = 'price';
        price.textContent = `$${this.product.price}`;
        
        infoDiv.appendChild(title);
        infoDiv.appendChild(desc);
        infoDiv.appendChild(price);
        
        // Actions
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'product-actions';
        
        const addBtn = AtomButton.create('success', 'Thêm vào giỏ', () => {
            this.onAddToCart && this.onAddToCart(this.product);
        });
        
        const viewBtn = AtomButton.create('secondary', 'Xem chi tiết', () => {
            this.onViewDetails && this.onViewDetails(this.product);
        });
        
        actionsDiv.appendChild(addBtn);
        actionsDiv.appendChild(viewBtn);
        
        // Assemble card
        card.appendChild(img);
        card.appendChild(infoDiv);
        card.appendChild(actionsDiv);
        
        return card;
    }

    static create(product, onAddToCart, onViewDetails) {
        const instance = new OrganismProductCard(product, onAddToCart, onViewDetails);
        return instance.render();
    }
}