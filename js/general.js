class FormFramework {
    constructor({target}) {
        this.target = target;

        const saved = localStorage.getItem('myFormData');


        if (saved) {
            this.createBlock(saved);
        } else {
            this.createForm();
            this.addField('<input type="text" name="username" placeholder="Enter username">')
            this.addField('<input type="password" name="password" placeholder="Enter password">');
            this.addCheckbox();
        }


    }

    createForm() {
        this.form = document.createElement('form');
        this.form.classList = 'my-form';
        this.model = {};

        this.button = document.createElement('button');
        this.button.type = 'button';
        this.button.textContent = 'Login';

        this.button.addEventListener('click', (e) => {
            e.preventDefault();
            this.login();
        });

        this.form.appendChild(this.button);

        if (this.target) {
            const container = document.querySelector(this.target);
            if (container) {
                container.appendChild(this.form);
            }
        }
    }

    createBlock(data) {
        const formData = JSON.parse(data);

        this.block = document.createElement('div');
        this.block.classList.add('block-panel');

        const title = document.createElement('h1');
        title.innerText = `Hello, ${formData.username}. You are logged in.`;

        this.block.appendChild(title);

        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Logout';

        this.block.appendChild(button);

        button.addEventListener('click', () => {
            this.logout();
        })

        if (this.target) {
            const container = document.querySelector(this.target);
            if (container) {
                container.appendChild(this.block);
            }
        }

    }

    addField(htmlString) {
        const template = document.createElement('template');
        template.innerHTML = htmlString.trim();
        const field = template.content.firstChild;

        if (field.name) {
            this.model[field.name] = field.value || '';
            field.addEventListener('input', () => {
                this.model[field.name] = field.value;
            });
        }

        this.form.insertBefore(field, this.button);
        return this;
    }

    addCheckbox() {
        const container = document.createElement('div');
        container.classList.add('checkbox');

        const check = document.createElement('input');
        check.setAttribute('type', 'checkbox');
        check.setAttribute('id', 'remember');
        check.setAttribute('name', 'remember');

        const label = document.createElement('label');
        label.setAttribute('for', 'remember');
        label.innerText = 'Remember me';

        container.appendChild(check);
        container.appendChild(label);

        this.form.insertBefore(container, this.button);

        this.model.remember = false;

        check.addEventListener('change', () => {
            this.model.remember = check.checked;
        });
    }

    login() {
        if (this.model.remember) {
            localStorage.setItem('myFormData', JSON.stringify(this.model));
            location.reload();
        }
    }

    logout() {
        localStorage.removeItem('myFormData');
        location.reload();

    }
}


const myForm = new FormFramework({
    target: '#app',
    className: 'my-form',
    buttonText: 'Send',
});
