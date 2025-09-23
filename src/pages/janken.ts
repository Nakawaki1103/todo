export function init () {
    const buttons = document.querySelectorAll('.hand');
    
    buttons.forEach((button)=>{
        button.addEventListener('click',()=>{
            const player = button.dataset.hand;

            const computer = ['グー', 'チョキ', 'パー'];
            const comresult = computer[Math.floor(Math.random() * computer.length)];

            let resultText = '';
            if (player === comresult) {
                resultText = '引き分け！';
            } else if (
                (player === 'グー' && comresult === 'チョキ') ||
                (player === 'チョキ' && comresult === 'パー') ||
                (player === 'パー' && comresult === 'グー')
            ) {
                resultText = 'あなたの勝ち！';
            } else {
                resultText = 'あなたの負け！';
            }

            const display = document.getElementById('result');
            if (display) {
                display.textContent = resultText;
            }
        })
    })
}
