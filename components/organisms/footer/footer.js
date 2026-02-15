// components/organisms/footer/footer.js
class OrganismFooter {
    constructor() {
        this.year = new Date().getFullYear();
    }

    render() {
        const footer = document.createElement('footer');
        footer.className = 'organism-footer';
        
        const text = document.createElement('p');
        text.className = 'atom-text';
        text.textContent = `© ${this.year} Atomic Shop. Tất cả quyền được bảo lưu.`;
        
        const socialDiv = document.createElement('div');
        socialDiv.className = 'social-icons';
        
        // Social icons
        const facebookIcon = AtomIcon.create('facebook', 'medium', 'primary', () => {
            window.open('https://facebook.com', '_blank');
        });
        
        const twitterIcon = AtomIcon.create('twitter', 'medium', 'primary', () => {
            window.open('https://twitter.com', '_blank');
        });
        
        const instagramIcon = AtomIcon.create('instagram', 'medium', 'primary', () => {
            window.open('https://instagram.com', '_blank');
        });
        
        socialDiv.appendChild(facebookIcon);
        socialDiv.appendChild(twitterIcon);
        socialDiv.appendChild(instagramIcon);
        
        footer.appendChild(text);
        footer.appendChild(socialDiv);
        
        return footer;
    }

    static create() {
        const instance = new OrganismFooter();
        return instance.render();
    }
}