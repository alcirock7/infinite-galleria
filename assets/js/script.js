/* --- INFINITE GALLERIA FUNCTIONS (STABLE MOBILE) --- */

function openSidebar(id) {
    const originalImg = document.querySelector(`[onclick="openSidebar('${id}')"] img`).src;
    const dataContent = document.getElementById(id + '-data').innerHTML;
    
    const modal = document.getElementById('gallery-modal');
    document.getElementById('main-modal-img').src = originalImg;
    document.getElementById('modal-info-content').innerHTML = dataContent;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; 

    setTimeout(() => {
        modal.classList.add('open');
    }, 10);
}

function closeModal() {
    const modal = document.getElementById('gallery-modal');
    
    modal.classList.remove('open');
    document.body.style.overflow = 'auto'; 

    setTimeout(() => {
        modal.style.display = 'none';
    }, 400); 
}

function closeSidebar() {
    document.getElementById('sidebar-panel').classList.remove('active');
}

// --- YENİ LEMON SQUEEZY CHECKOUT YÖNLENDİRİCİSİ (12 ESER TAM LİSTE) ---
function goToCheckout(event, artId) {
    event.preventDefault(); 
    
    const selectedTier = event.target.querySelector('input[name="tier"]:checked').value;

    const checkoutLinks = {
        'art1': {
            'standard': 'https://siten.lemonsqueezy.com/checkout/buy/link1',
            'extended': 'https://siten.lemonsqueezy.com/checkout/buy/link2',
            'exclusive': 'https://siten.lemonsqueezy.com/checkout/buy/link3'
        },
        'art2': {
            'standard': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/0e75230b-1b68-440b-be5c-c04c7d4aeb10?discount=0',
            'extended': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/0e75230b-1b68-440b-be5c-c04c7d4aeb10?discount=0',
            'exclusive': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/0e75230b-1b68-440b-be5c-c04c7d4aeb10?discount=0'
        },
        'art3': {
            'standard': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/980a8585-c20d-4cdc-a0a4-3e9eef4b1c60?discount=0',
            'extended': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/980a8585-c20d-4cdc-a0a4-3e9eef4b1c60?discount=0',
            'exclusive': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/980a8585-c20d-4cdc-a0a4-3e9eef4b1c60?discount=0'
        },
        'art4': {
            'standard': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/b4534f67-351b-40c1-b99e-97d430d4ce42?discount=0',
            'extended': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/b4534f67-351b-40c1-b99e-97d430d4ce42?discount=0',
            'exclusive': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/b4534f67-351b-40c1-b99e-97d430d4ce42?discount=0'
        },
        'art5': {
            'standard': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/d23a29de-e684-48e8-8993-749089bdc644?discount=0',
            'extended': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/d23a29de-e684-48e8-8993-749089bdc644?discount=0',
            'exclusive': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/d23a29de-e684-48e8-8993-749089bdc644?discount=0'
        },
        'art6': {
            'standard': 'https://siten.lemonsqueezy.com/checkout/buy/link16',
            'extended': 'https://siten.lemonsqueezy.com/checkout/buy/link17',
            'exclusive': 'https://siten.lemonsqueezy.com/checkout/buy/link18'
        },
        'art7': {
            'standard': 'https://siten.lemonsqueezy.com/checkout/buy/link19',
            'extended': 'https://siten.lemonsqueezy.com/checkout/buy/link20',
            'exclusive': 'https://siten.lemonsqueezy.com/checkout/buy/link21'
        },
        'art8': {
            'standard': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/3506b9fe-6496-452a-862b-6b368695e4ac?discount=0',
            'extended': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/3506b9fe-6496-452a-862b-6b368695e4ac?discount=0',
            'exclusive': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/3506b9fe-6496-452a-862b-6b368695e4ac?discount=0'
        },
        'art9': {
            'standard': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/038e290a-0632-401d-89f7-d10a228eec1f?discount=0',
            'extended': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/038e290a-0632-401d-89f7-d10a228eec1f?discount=0',
            'exclusive': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/038e290a-0632-401d-89f7-d10a228eec1f?discount=0'
        },
        'art10': {
            'standard': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/44d7cb74-2fcd-4364-90c9-f92927f73bac?discount=0',
            'extended': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/44d7cb74-2fcd-4364-90c9-f92927f73bac?discount=0',
            'exclusive': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/44d7cb74-2fcd-4364-90c9-f92927f73bac?discount=0'
        },
        'art11': {
            'standard': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/a24b19dc-db55-4da5-a4d3-fb01a3c46994?discount=0',
            'extended': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/a24b19dc-db55-4da5-a4d3-fb01a3c46994?discount=0',
            'exclusive': 'https://infinite-galleria.lemonsqueezy.com/checkout/buy/a24b19dc-db55-4da5-a4d3-fb01a3c46994?discount=0'
        },
        'art12': {
            'standard': 'https://siten.lemonsqueezy.com/checkout/buy/link34',
            'extended': 'https://siten.lemonsqueezy.com/checkout/buy/link35',
            'exclusive': 'https://siten.lemonsqueezy.com/checkout/buy/link36'
        }
    };

    if (checkoutLinks[artId] && checkoutLinks[artId][selectedTier]) {
        window.open(checkoutLinks[artId][selectedTier], '_blank'); 
    } else {
        alert("Bu eser ve paket için ödeme linki henüz sisteme girilmedi kanka! Kodu kontrol et.");
    }
}
