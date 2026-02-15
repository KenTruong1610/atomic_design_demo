// components/organisms/newsletter/newsletter.js
class OrganismNewsletter {
    constructor(onSubscribe) {
        this.onSubscribe = onSubscribe;
    }

    render() {
        const section = document.createElement('section');
        section.className = 'organism-newsletter';
        
        const heading = document.createElement('h2');
        heading.className = 'atom-heading atom-heading--h2';
        heading.textContent = 'Đăng ký nhận tin';
        
        const text = document.createElement('p');
        text.className = 'atom-text';
        text.textContent = 'Nhận thông tin về sản phẩm mới nhất';
        
        const searchBox = document.createElement('div');
        searchBox.className = 'molecule-search-box';
        searchBox.style.maxWidth = '500px';
        
        const emailInput = document.createElement('input');
        emailInput.className = 'atom-input';
        emailInput.type = 'email';
        emailInput.placeholder = 'Email của bạn';
        
        const subscribeBtn = AtomButton.create('primary', 'Đăng ký', () => {
            if (this.onSubscribe) {
                this.onSubscribe(emailInput.value);
                emailInput.value = '';
            }
        });
        
        searchBox.appendChild(emailInput);
        searchBox.appendChild(subscribeBtn);
        
        section.appendChild(heading);
        section.appendChild(text);
        section.appendChild(searchBox);
        
        return section;
    }

    static create(onSubscribe) {
        const instance = new OrganismNewsletter(onSubscribe);
        return instance.render();
    }
}