
// ============================================================
// SCOUTIQ — INTERACTIVE SCOUTING PREVIEW
// Illustrative demonstration; not a live data connection.
// ============================================================

// 1. Demonstration player profiles

const players = [
    {
        name: 'Michael Carrick',
        club: 'Manchester United',
        role: 'Central Midfielder',
        accuracy: 86.62,
        progressive: 24.39,
        score: 90.22
    },
    {
        name: 'John Obi Mikel',
        club: 'Chelsea',
        role: 'Defensive Midfielder',
        accuracy: 90.95,
        progressive: 19.25,
        score: 83.28
    },
    {
        name: 'Georginio Wijnaldum',
        club: 'Newcastle United',
        role: 'Attacking Midfielder',
        accuracy: 83.47,
        progressive: 13.05,
        score: 82.47
    },
    {
        name: 'Wes Hoolahan',
        club: 'Norwich City',
        role: 'Attacking Midfielder',
        accuracy: 79.49,
        progressive: 15.42,
        score: 79.54
    },
    {
        name: 'Ki Sung-yueng',
        club: 'Swansea City',
        role: 'Central Midfielder',
        accuracy: 90.33,
        progressive: 15.31,
        score: 78.50
    },
    {
        name: 'Mohamed Elneny',
        club: 'Arsenal',
        role: 'Defensive Midfielder',
        accuracy: 92.07,
        progressive: 16.67,
        score: 78.03
    },
    {
        name: 'Almen Abdi',
        club: 'Watford',
        role: 'Wide Midfielder',
        accuracy: 79.80,
        progressive: 13.04,
        score: 69.48
    },
    {
        name: 'Riyad Mahrez',
        club: 'Leicester City',
        role: 'Wide Midfielder',
        accuracy: 69.51,
        progressive: 16.01,
        score: 56.47
    }
];

// 2. Element access and selection state

const $ = id => document.getElementById(id);

let selectedName = 'Michael Carrick';

// 3. Filter players by position, name, or club

function filteredPlayers() {

    const role = $('roleFilter').value;

    const query = $('playerSearch')
        .value
        .trim()
        .toLowerCase();

    return players.filter(player => {

        const matchesRole =
            role === 'all' || player.role === role;

        const searchableText =
            `${player.name} ${player.club}`.toLowerCase();

        const matchesSearch =
            searchableText.includes(query);

        return matchesRole && matchesSearch;

    });
}

// 4. Update individual player snapshot

function setProfile(player) {

    selectedName = player.name;

    $('profileInitials').textContent = player.name
        .split(' ')
        .map(word => word[0])
        .slice(0, 2)
        .join('');

    $('profileName').textContent = player.name;

    $('profileClub').textContent =
        `${player.club} · ${player.role}`;

    $('profileAccuracy').textContent =
        `${player.accuracy.toFixed(2)}%`;

    $('profileProgressive').textContent =
        `${player.progressive.toFixed(2)}%`;

    $('profileScore').textContent =
        player.score.toFixed(2);

    $('accuracyMeter').style.width =
        `${player.accuracy}%`;

    $('progressMeter').style.width =
        `${player.progressive}%`;

    document.querySelectorAll('#playerTable tr')
        .forEach(row => {

            row.classList.toggle(
                'selected',
                row.dataset.player === player.name
            );

        });
}

// 5. Clear snapshot when no players match

function clearProfile() {

    selectedName = null;

    $('profileInitials').textContent = '—';

    $('profileName').textContent =
        'No player selected';

    $('profileClub').textContent =
        'Adjust your search or position filter';

    $('profileAccuracy').textContent = '—';

    $('profileProgressive').textContent = '—';

    $('profileScore').textContent = '—';

    $('accuracyMeter').style.width = '0%';

    $('progressMeter').style.width = '0%';
}

// 6. Render leaderboard and summary statistics

function renderPlayers() {

    const list = filteredPlayers()
        .sort((a, b) => b.score - a.score);

    $('playerCount').textContent =
        String(list.length).padStart(2, '0');

    $('avgAccuracy').textContent = list.length
        ? (
            list.reduce(
                (sum, player) => sum + player.accuracy,
                0
            ) / list.length
        ).toFixed(1) + '%'
        : '—';

    $('avgProgressive').textContent = list.length
        ? (
            list.reduce(
                (sum, player) => sum + player.progressive,
                0
            ) / list.length
        ).toFixed(1) + '%'
        : '—';

    $('topScore').textContent = list.length
        ? list[0].score.toFixed(1)
        : '—';

    $('topPlayer').textContent = list.length
        ? list[0].name
        : 'No players match';

    $('playerTable').replaceChildren();

    // Handle empty search results.

    if (!list.length) {

        const row = document.createElement('tr');

        const cell = document.createElement('td');

        cell.colSpan = 6;

        cell.textContent = 'No matching players';

        row.append(cell);

        $('playerTable').append(row);

        clearProfile();

        return;
    }

    // Populate the leaderboard.

    for (const player of list) {

        const row = document.createElement('tr');

        row.dataset.player = player.name;

        const values = [
            player.name,
            player.club,
            player.role,
            player.accuracy.toFixed(2) + '%',
            player.progressive.toFixed(2) + '%',
            player.score.toFixed(2)
        ];

        values.forEach((value, index) => {

            const cell = document.createElement('td');

            cell.textContent = value;

            if (index === 5) {

                cell.classList.add('score-cell');

            }

            row.append(cell);

        });

        row.addEventListener('click', () => {

            setProfile(player);

        });

        $('playerTable').append(row);
    }

    // Preserve the selected player when possible.

    const selectedPlayer = list.find(
        player => player.name === selectedName
    ) || list[0];

    setProfile(selectedPlayer);
}

// 7. Connect dashboard controls

$('roleFilter').addEventListener(
    'change',
    renderPlayers
);

$('playerSearch').addEventListener(
    'input',
    renderPlayers
);

// Initialize the demonstration.

renderPlayers();

// 8. Update footer year

$('year').textContent = new Date().getFullYear();

// 9. Mobile navigation

const menu = document.querySelector('.menu-toggle');

const navigation = document.querySelector('nav');

menu.addEventListener('click', () => {

    const open = navigation.classList.toggle('open');

    menu.setAttribute(
        'aria-expanded',
        String(open)
    );
});

document.querySelectorAll('nav a')
    .forEach(link => {

        link.addEventListener('click', () => {

            navigation.classList.remove('open');

            menu.setAttribute(
                'aria-expanded',
                'false'
            );

        });
    });
