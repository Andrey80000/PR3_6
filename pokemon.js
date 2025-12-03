class Selectors {
    constructor(name) {
        this.elName = document.getElementById(`name-${name}`);
        this.elHP = document.getElementById(`health-${name}`);
        this.elProgressbar = document.getElementById(`progressbar-${name}`);
        this.elEnergy = document.getElementById(`energy-${name}`);
    }
}

class Pokemon extends Selectors {
    constructor({name, hp, defaultEnergy, energy, btnU, selectors, attacks = []}) {
        super(selectors);
        this.name = name;
        this.defaultHP = hp;
        this.damageHP = hp;
        this.attacks = attacks;
        this.defaultEnergy = defaultEnergy;
        this.energy = energy;
        this.btnU = btnU;

        this.renderHP();
        this.renderEnergy();
    }

    renderHP = () => {
        this.renderHPLife();
        this.renderProgressbarHP();
    }

    renderHPLife = () => {
        const {elHP, damageHP, defaultHP, elName, name } = this
        elHP.innerText = damageHP + ' / ' + defaultHP;
        elName.innerText = name;
    }

    renderProgressbarHP = () => {
        const {elProgressbar, damageHP} = this
        elProgressbar.style.width = damageHP + '%';
        if (damageHP > 150) {
            elProgressbar.style.background = 'green';
        } else if (damageHP > 75) {
            elProgressbar.style.background = 'yellow';
        } else {
            elProgressbar.style.background = 'red';
        }
    }

    renderEnergy = () => {
        const {elEnergy, energy, defaultEnergy} = this
        elEnergy.innerText = energy + ' / ' + defaultEnergy;
    }

    changeHP = (count, cb) => {
        if (this.damageHP <= count) {
            this.damageHP = 0;
            alert('Бедный ' + this.name + ' проиграйл бой!');
        } else {
            this.damageHP -= count;
        }
        this.renderHP();
        cb && cb(count);
    }

    changeEnergy = (count) => {
        const { defaultEnergy, btnU } = this;
        if (this.energy < defaultEnergy) {
            this.energy += count;
            if (this.energy >= defaultEnergy) {
                this.energy = defaultEnergy;
                btnU.disabled = false;
            }
        }
        this.renderEnergy();
    }
}

export default Pokemon;