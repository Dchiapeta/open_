// Data de hoje em algarismos romanos
function getTodayInRoman() {
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    const toRoman = (num) => {
        const romanNumerals = [
            ['M', 1000], ['CM', 900], ['D', 500], ['CD', 400],
            ['C', 100], ['XC', 90], ['L', 50], ['XL', 40],
            ['X', 10], ['IX', 9], ['V', 5], ['IV', 4], ['I', 1]
        ];
        let result = '';
        for (let [roman, value] of romanNumerals) {
            while (num >= value) {
                result += roman;
                num -= value;
            }
        }
        return result;
    };

    return `${toRoman(day)}/${toRoman(month)}/${toRoman(year)}`;
}

// Feitiços de Harry Potter
const harryPotterSpells = [
    'expelliarmus', 'wingardium leviosa', 'expecto patronum', 'avada kedavra',
    'crucio', 'imperio', 'lumos', 'nox', 'alohomora', 'accio',
    'protego', 'riddikulus', 'stupefy', 'obliviate', 'sectumsempra',
    'levicorpus', 'petrificus totalus', 'incendio', 'aguamenti', 'reparo'
];

// Bandeiras do Leste Europeu
const easternEuropeanFlags = ['🇵🇱', '🇨🇿', '🇸🇰', '🇭🇺', '🇷🇴', '🇧🇬', '🇺🇦', '🇧🇾', '🇷🇸', '🇭🇷', '🇸🇮', '🇲🇩', '🇦🇱', '🇲🇰', '🇧🇦', '🇲🇪', '🇽🇰', '🇪🇪', '🇱🇻', '🇱🇹'];

// Elementos do DOM
const passwordInput = document.getElementById('password');
const creatorNameInput = document.getElementById('creatorName');
const validationResults = document.getElementById('validationResults');
const submitBtn = document.getElementById('submitBtn');
const form = document.getElementById('registerForm');

// Requisitos da senha
const requirements = [
    {
        id: 'minChars',
        text: 'Mínimo de 5 caracteres',
        validate: (pwd) => pwd.length >= 5
    },
    {
        id: 'hasNumber',
        text: 'Pelo menos um número',
        validate: (pwd) => /\d/.test(pwd)
    },
    {
        id: 'hasUpperCase',
        text: 'Pelo menos uma letra maiúscula',
        validate: (pwd) => /[A-Z]/.test(pwd)
    },
    {
        id: 'hasEmoji',
        text: 'Precisa ter um emoji',
        validate: (pwd) => /[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/u.test(pwd)
    },
    {
        id: 'hasRomanDate',
        text: 'Data de hoje em algarismos romanos',
        validate: (pwd) => pwd.includes(getTodayInRoman())
    },
    {
        id: 'hasPi',
        text: 'Os 4 primeiros números de PI',
        validate: (pwd) => pwd.includes('3141')
    },
    {
        id: 'hasUpArrow',
        text: 'Uma seta para cima',
        validate: (pwd) => pwd.includes('⬆') || pwd.includes('↑') || pwd.includes('⬆️')
    },
    {
        id: 'hasHexa',
        text: 'Ano em que o Brasil ganhou o hexa',
        validate: (pwd) => pwd.includes('2026')
    },
    {
        id: 'hasEasternFlag',
        text: 'Bandeira de um país do Leste Europeu',
        validate: (pwd) => easternEuropeanFlags.some(flag => pwd.includes(flag))
    },
    {
        id: 'hasAllVowels',
        text: 'Todas as vogais maiúsculas',
        validate: (pwd) => ['A', 'E', 'I', 'O', 'U'].every(vowel => pwd.includes(vowel))
    },
    {
        id: 'hasCountryCode',
        text: 'Código de telefone do seu país',
        validate: (pwd) => /\+\d{1,3}/.test(pwd)
    },
    {
        id: 'flagAtPosition4',
        text: 'Bandeira do Leste Europeu deve estar na posição 4',
        validate: (pwd) => {
            if (pwd.length < 4) return false;
            const char = pwd[3];
            return easternEuropeanFlags.some(flag => flag.includes(char) || char === flag);
        }
    },
    {
        id: 'hasSpell',
        text: 'Um feitiço de Harry Potter',
        validate: (pwd) => harryPotterSpells.some(spell => pwd.toLowerCase().includes(spell))
    },
    {
        id: 'hasCharCount',
        text: 'Sua senha está longa demais! Ela precisa ter no máximo 30 caracteres.',
        validate: (pwd) => [...pwd].length <= 30
    },
    {
        id: 'hasCreatorName',
        text: 'Nome do criador',
        validate: (pwd) => pwd.toLowerCase().includes('diogo')
    },
    {
        id: 'hasYourName',
        text: 'Seu nome',
        validate: (pwd, creatorName) => {
            if (!creatorName) return false;
            return pwd.toLowerCase().includes(creatorName.toLowerCase());
        }
    },
    {
        id: 'max30Chars',
        text: 'Sua senha está muito longa, ela precisa ter no máximo 30 caracteres',
        validate: (pwd) => [...pwd].length <= 30
    },
    {
        id: 'timeExpired',
        text: 'Tempo excedido',
        validate: (pwd) => false
    }
];

// Mostrar resultados da validação - apenas o primeiro requisito faltante
function showValidationResults() {
    const password = passwordInput.value;
    const creatorName = creatorNameInput.value;

    // Verificar dedo do meio primeiro
    if (password.includes('🖕')) {
        validationResults.innerHTML = `
            <h3>❌ Não pode dedo do meio, seu sem educação!</h3>
        `;
        validationResults.classList.add('show');
        return;
    }

    // Encontrar o primeiro requisito que NÃO foi cumprido
    let firstMissingRequirement = null;

    for (let i = 0; i < requirements.length; i++) {
        const req = requirements[i];
        const isValid = req.validate(password, creatorName);

        if (!isValid) {
            firstMissingRequirement = req;
            break;
        }
    }

    // Se encontrou um requisito faltando, mostrar apenas ele
    if (firstMissingRequirement) {
        validationResults.innerHTML = `
            <h3>❌ Sua senha não atende aos critérios obrigatórios!</h3>
            <p class="missing-requirement">${firstMissingRequirement.text}</p>
        `;
        validationResults.classList.add('show');
    } else {
        // Se tudo estiver válido (impossível por causa do hexa)
        validationResults.innerHTML = `
            <h3>🎉 Parabéns! Você conseguiu o impossível!</h3>
            <p style="text-align: center; color: #00ff88; font-size: 0.6em; margin-top: 10px; line-height: 1.5;">(Mentira, você não conseguiu) 😈</p>
        `;
        validationResults.classList.add('show');
    }
}

// Event listeners
form.addEventListener('submit', (e) => {
    e.preventDefault();
    showValidationResults();
});

// Limpar resultados ao digitar
passwordInput.addEventListener('input', () => {
    validationResults.classList.remove('show');
    validationResults.innerHTML = '';
});

creatorNameInput.addEventListener('input', () => {
    validationResults.classList.remove('show');
    validationResults.innerHTML = '';
});
