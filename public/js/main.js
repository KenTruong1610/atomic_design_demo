// public/js/main.js

// Import all component classes
// Note: In a real project, you would use module bundler like Webpack
// For this demo, we assume all classes are available globally

// Sample product data
const sampleProducts = [
    { 
        id: 1, 
        name: 'Laptop Pro', 
        price: 999, 
        image: 'https://placehold.co/300x200/007bff/white?text=Laptop', 
        description: 'Laptop cao cấp cho dân văn phòng' 
    },
    { 
        id: 2, 
        name: 'Smartphone X', 
        price: 699, 
        image: 'https://placehold.co/300x200/28a745/white?text=Smartphone', 
        description: 'Điện thoại thông minh mới nhất' 
    },
    { 
        id: 3, 
        name: 'Tablet Air', 
        price: 399, 
        image: 'https://placehold.co/300x200/dc3545/white?text=Tablet', 
        description: 'Máy tính bảng mỏng nhẹ' 
    },
    { 
        id: 4, 
        name: 'Smartwatch', 
        price: 199, 
        image: 'https://placehold.co/300x200/ffc107/white?text=Watch', 
        description: 'Đồng hồ thông minh đa năng' 
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');
    
    // Create template with sample data
    const homeTemplate = TemplateHome.create(sampleProducts, []);
    
    // Store reference to template
    window.currentTemplate = homeTemplate;
    
    // Append to app
    app.appendChild(homeTemplate);
});

// Demo function to show component isolation
function showComponentDemo() {
    const demoContainer = document.getElementById('componentDemo');
    if (!demoContainer) return;
    
    // Clear container
    demoContainer.innerHTML = '<h2>Component Demo</h2>';
    
    // Demo Atoms
    const atomDemo = document.createElement('div');
    atomDemo.className = 'demo-section';
    atomDemo.innerHTML = '<h3>Atoms Demo</h3>';
    
    // Button demo
    atomDemo.appendChild(AtomButton.create('primary', 'Primary Button'));
    atomDemo.appendChild(AtomButton.create('secondary', 'Secondary Button'));
    atomDemo.appendChild(document.createElement('br'));
    atomDemo.appendChild(document.createElement('br'));
    
    // Input demo
    atomDemo.appendChild(AtomInput.create('text', 'Enter text...'));
    
    // Icon demo
    atomDemo.appendChild(document.createElement('br'));
    atomDemo.appendChild(AtomIcon.create('cart', 'large', 'primary'));
    atomDemo.appendChild(AtomIcon.create('user', 'large', 'secondary'));
    
    demoContainer.appendChild(atomDemo);
    
    // Demo Molecules
    const moleculeDemo = document.createElement('div');
    moleculeDemo.className = 'demo-section';
    moleculeDemo.innerHTML = '<h3>Molecules Demo</h3>';
    
    // Search box demo
    moleculeDemo.appendChild(MoleculeSearchBox.create(
        (value) => console.log('Searching:', value),
        'Demo search...'
    ));
    
    demoContainer.appendChild(moleculeDemo);
    
    // Demo Organisms
    const organismDemo = document.createElement('div');
    organismDemo.className = 'demo-section';
    organismDemo.innerHTML = '<h3>Organisms Demo</h3>';
    
    // Product card demo
    organismDemo.appendChild(OrganismProductCard.create(
        sampleProducts[0],
        (p) => alert(`Added ${p.name} to cart`),
        (p) => alert(`Viewing ${p.name}`)
    ));
    
    demoContainer.appendChild(organismDemo);
}