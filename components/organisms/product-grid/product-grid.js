// components/organisms/product-grid/product-grid.js
class OrganismProductGrid {
    constructor(products = [], onAddToCart, onViewDetails) {
        this.products = products;
        this.onAddToCart = onAddToCart;
        this.onViewDetails = onViewDetails;
    }

    render() {
        const grid = document.createElement('div');
        grid.className = 'organism-product-grid';
        
        this.products.forEach(product => {
            const card = OrganismProductCard.create(
                product,
                this.onAddToCart,
                this.onViewDetails
            );
            grid.appendChild(card);
        });
        
        return grid;
    }

    updateProducts(products) {
        this.products = products;
        const newGrid = this.render();
        this.element.parentNode.replaceChild(newGrid, this.element);
        this.element = newGrid;
    }

    static create(products, onAddToCart, onViewDetails) {
        const instance = new OrganismProductGrid(products, onAddToCart, onViewDetails);
        return instance.render();
    }
}