import Pokemon from "./pokemon.js";

export function random(num) {
    return Math.ceil(Math.random() * num);
}

export function generateLog(firstPerson, secondPerson, count) {
    const {name, damageHP, defaultHP} = firstPerson;
    const {name: Sname} = secondPerson;
    const logs = [
        `${name} вспомнил что-то важное, но неожиданно ${Sname}, не помня себя от испуга, ударил в предплечье врага. ${count},  ${damageHP}/${defaultHP}`,
        `${name} поперхнулся, и за это ${Sname} с испугу приложил прямой удар коленом в лоб врага. ${count},  ${damageHP}/${defaultHP}`,
        `${name} забылся, но в это время наглый ${Sname}, приняв волевое решение, неслышно подойдя сзади, ударил. ${count},  ${damageHP}/${defaultHP}`,
        `${name} пришел в себя, но неожиданно ${Sname} случайно нанес мощнейший удар. ${count},  ${damageHP}/${defaultHP}`,
        `${name} поперхнулся, но в это время ${Sname} нехотя раздробил кулаком \<вырезанно цензурой\> противника. ${count},  ${damageHP}/${defaultHP}`,
        `${name} удивился, а ${Sname} пошатнувшись влепил подлый удар. ${count},  ${damageHP}/${defaultHP}`,
        `${name} высморкался, но неожиданно ${Sname} провел дробящий удар. ${count},  ${damageHP}/${defaultHP}`,
        `${name} пошатнулся, и внезапно наглый ${Sname} беспричинно ударил в ногу противника. ${count},  ${damageHP}/${defaultHP}`,
        `${name} расстроился, как вдруг, неожиданно ${Sname} случайно влепил стопой в живот соперника. ${count},  ${damageHP}/${defaultHP}`,
        `${name} пытался что-то сказать, но вдруг, неожиданно ${Sname} со скуки, разбил бровь сопернику. ${count},  ${damageHP}/${defaultHP}`
    ];

    return logs[random(logs.length) - 1];
}

export function addLog(log, logs) {
    if (logs.children.length >= 6) logs.removeChild(logs.lastChild);
    const $p = document.createElement('p');
    $p.classList.add('logs-item');
    $p.innerText = `${log}`;
    logs.insertBefore($p, logs.children[0]);
}

export function clickCounts(button, limit, text) {
    let count = 0;

    return function() {
        count++;
        if (count == limit) {
            console.log("Ліміт перевищено");
            button.disabled = true;
            button.innerText = `${text}\n0/${limit}`;
            return;
        }
        const curent = limit - count;
        button.innerText = `${text}\n${curent}/${limit}`;
        console.log(`Залишилось ${curent}/${limit} кліків`);
    }
}

export function resetEnemyAtkButtons(player1, player2, control, logs) {
    document.querySelectorAll('.control .button-enemy').forEach(item => item.remove());

    player2.attacks.forEach(item => {
        const $btn = document.createElement('button');
        $btn.classList.add('button-enemy');
        $btn.innerText = item.name;
        const btnCount = clickCounts($btn, item.maxCount, item.name);

        $btn.addEventListener('click', () => {
            btnCount();
            player2.changeEnergy(random(4));
            player1.changeHP(random(item.maxDamage) + item.minDamage, function(count) {
                const log = generateLog(player1, player2, count)
                addLog(log, logs);

                if (player1.damageHP <= 0) {
                    EndGame(control);
                }
            });
        })
    
        control.appendChild($btn);
    });
}

export function spawnNextEnemy(pokemons, player1, control, logs) {
    const enemy_pokemons = pokemons.filter(item => item.name !== 'Pikachu');
    const character = pokemons[random(enemy_pokemons.length)];
    const newPlayer2 = new Pokemon({
        ...character,
        selectors: 'player2',
        defaultEnergy: 10,
        energy: 0,
        btnU: document.getElementById('btn-ultimate-player2'),
    });

    newPlayer2.renderHP();
    newPlayer2.renderEnergy();
    newPlayer2.btnU.disabled = true;

    resetEnemyAtkButtons(player1, newPlayer2, control, logs)

    return newPlayer2;
}

export function enemyAttack(player1, player2, control, logs) {
    player2.changeEnergy(random(4));
    player1.changeHP(random(player2.attacks[0].maxDamage) + player2.attacks[0].minDamage, function(count) {
        const log = generateLog(player1, player2, count)
        addLog(log, logs);

        if (player1.damageHP <= 0) {
            EndGame(control);
        }
    });
}

function EndGame(control) {
    document.querySelectorAll('.button').forEach(item => item.remove());
    document.querySelectorAll('.button-enemy').forEach(item => item.remove());
    document.querySelectorAll('.logs-item').forEach(item => item.remove());
    const $resetbtn = document.createElement('button');
    $resetbtn.classList.add('button');
    $resetbtn.innerText = "RESET GAME";
    $resetbtn.style.width = '180px';
    
    $resetbtn.addEventListener('click', function() {
        location.reload();
    });

    control.appendChild($resetbtn);
}