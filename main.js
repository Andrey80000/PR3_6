import Pokemon from "./pokemon.js";
import { random, generateLog, addLog, clickCounts, resetEnemyAtkButtons, spawnNextEnemy, enemyAttack } from "./utils.js";
import { pokemons } from "./pokemons.js";

const $btnU1 = document.getElementById('btn-ultimate-player1');
const $btnU2 = document.getElementById('btn-ultimate-player2');
const $logs = document.getElementById('logs')
const $control = document.querySelector('.control')

const UltimateCountPlayer1 = clickCounts($btnU1, 2, "Ultimate");
const UltimateCountPlayer2 = clickCounts($btnU2, 2, "Ultimate");

const character1 = pokemons.find(item => item.name === 'Pikachu');
const enemy_pokemons = pokemons.filter(item => item.name !== 'Pikachu');
const character2 = pokemons[random(enemy_pokemons.length)];

const player1 = new Pokemon({
    ...character1,
    selectors: 'player1',
    defaultEnergy: 10,
    energy: 0,
    btnU: $btnU1,
});

let player2 = new Pokemon({
    ...character2,
    selectors: 'player2',
    defaultEnergy: 10,
    energy: 0,
    btnU: $btnU2,
});

player1.attacks.forEach(item => {
    const $btn = document.createElement('button');
    $btn.classList.add('button');
    $btn.innerText = item.name;
    const btnCount = clickCounts($btn, item.maxCount, item.name);

    $btn.addEventListener('click', () => {
        btnCount();
        player1.changeEnergy(random(4));
        player2.changeHP(random(item.maxDamage) + item.minDamage, function(count) {
            const log = generateLog(player2, player1, count);
            addLog(log, $logs);
            
            if (player2.damageHP > 0) {
                enemyAttack(player1, player2, $control, $logs);
            }

            if (player2.damageHP <= 0) {
                player2 = spawnNextEnemy(pokemons, player1, $control, $logs);
            }
        });
    })

    $control.appendChild($btn);
});

console.log(player1.attacks);

$btnU1.addEventListener('click', function() {
    UltimateCountPlayer1();
    player2.changeHP(random(100) + 20, function(count) {
        const log = `${player1.name} затосував СУПЕР атаку! ${count},  ${player2.damageHP}/${player2.defaultHP}`;
        addLog(log, $logs);

        if (player2.damageHP <= 0) {
                player2 = spawnNextEnemy(pokemons, player1, $control, $logs);
        }
    });
    player1.energy = 0;
    player1.renderEnergy();
    $btnU1.disabled = true;
});

$btnU2.addEventListener('click', function() {
    UltimateCountPlayer2()
    player1.changeHP(random(150) + 90, function(count) {
        const log = `${player2.name} затосував СУПЕР атаку! ${count},  ${player1.damageHP}/${player1.defaultHP}`;
        addLog(log, $logs);
    });
    player2.energy = 0;
    player2.renderEnergy();
    $btnU2.disabled = true;
});

function init() {
    console.log('Start Game!');
    player1.renderHP();
    player1.renderEnergy();
    player2.renderHP();
    player2.renderEnergy();
    $btnU1.disabled = true;
    $btnU2.disabled = true;

    resetEnemyAtkButtons(player1, player2, $control, $logs);
}

init();