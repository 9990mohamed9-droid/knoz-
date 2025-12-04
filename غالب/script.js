let cart = [];
let currentSlide = 0;

function initCart() {
    const saved = localStorage.getItem('cart');
    if (saved) {
        cart = JSON.parse(saved);
    }
    updateCartDisplay();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
}

function addToCart(productName, price) {
    const item = cart.find(item => item.name === productName);
    if (item) {
        item.quantity++;
    } else {
        cart.push({ name: productName, price: price, quantity: 1 });
    }
    saveCart();
    showNotification('تم إضافة المنتج للسلة');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
}

function updateQuantity(index, quantity) {
    if (quantity <= 0) {
        removeFromCart(index);
    } else {
        cart[index].quantity = quantity;
        saveCart();
    }
}

function updateCartDisplay() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
    
    const cartCountElements = document.querySelectorAll('.cart-count');
    const cartPriceElements = document.querySelectorAll('.cart-price');
    
    cartCountElements.forEach(el => {
        el.textContent = totalItems;
    });
    
    cartPriceElements.forEach(el => {
        el.textContent = totalPrice + ' USD';
    });

    const cartPage = document.querySelector('.cart-items');
    if (cartPage) {
        displayCartItems();
    }
}

function displayCartItems() {
    const cartContainer = document.querySelector('.cart-items');
    if (!cartContainer) return;

    if (cart.length === 0) {
        cartContainer.innerHTML = '<div style="padding: 40px; text-align: center; color: #999;">السلة فارغة</div>';
        return;
    }

    let html = '';
    cart.forEach((item, index) => {
        html += `
            <div class="cart-item">
                <button onclick="removeFromCart(${index})">حذف</button>
                <div>
                    <input type="number" min="1" value="${item.quantity}" 
                           onchange="updateQuantity(${index}, this.value)">
                </div>
                <div>${(item.price * item.quantity).toFixed(2)} USD</div>
                <div>${item.name}</div>
            </div>
        `;
    });

    cartContainer.innerHTML = html;
    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 10;
    const tax = subtotal * 0.05;
    const total = subtotal + shipping + tax;

    const summaryHtml = `
        <h2>ملخص الطلب</h2>
        <div class="summary-row">
            <span>المجموع الفرعي:</span>
            <span>${subtotal.toFixed(2)} USD</span>
        </div>
        <div class="summary-row">
            <span>الشحن:</span>
            <span>${shipping === 0 ? 'مجاني' : shipping.toFixed(2) + ' USD'}</span>
        </div>
        <div class="summary-row">
            <span>الضريبة (5%):</span>
            <span>${tax.toFixed(2)} USD</span>
        </div>
        <div class="summary-row total">
            <span>الإجمالي:</span>
            <span>${total.toFixed(2)} USD</span>
        </div>
        <button class="checkout-btn" onclick="checkout()">إكمال الشراء</button>
    `;

    const summaryContainer = document.querySelector('.cart-summary');
    if (summaryContainer) {
        summaryContainer.innerHTML = summaryHtml;
    }
}

function checkout() {
    if (cart.length === 0) {
        alert('السلة فارغة');
        return;
    }
    window.location.href = 'checkout.html';
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 1000;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.slider-item');
    if (slides.length === 0) return;

    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

function autoSlide() {
    const slides = document.querySelectorAll('.slider-item');
    if (slides.length === 0) return;

    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

const allProducts = [
    {
        id: 1,
        name: 'عسل السدر اليمني بالمكسرات عبوة 1 كجم',
        price: 93.26,
        originalPrice: 111.91,
        image: 'https://cdn.salla.sa/QmlwY/211b53d7-7758-472f-9b5a-f06efe52d007-500x500-UlsczXe307QLaHEVbZUP8pgrZGXu08mxifVV2sou.jpg',
        category: 'honey',
        description: 'عسل السدر اليمني بالمكسرات'
    },
    {
        id: 2,
        name: 'عسل السدر العصيمي الملكي 1 كجم',
        price: 122.57,
        originalPrice: 133.23,
        image: 'https://cdn.salla.sa/QmlwY/DoJ0npXRe2gzoeLVQh9GTVN1KJJ4qTPlZzsnyXBF.jpg',
        category: 'honey',
        description: 'أفضل وأجود أنواع عسل السدر'
    },
    {
        id: 3,
        name: 'عسل السدر العصيمي الملكي نصف كجم',
        price: 63.95,
        originalPrice: 66.61,
        image: 'https://cdn.salla.sa/QmlwY/RmuRhnK1mejduDPAacPEfVtBX3oR7HVEnxIjHuaq.jpg',
        category: 'honey',
        description: 'عسل سدر عصيمي 500 جم'
    },
    {
        id: 4,
        name: 'مسحوق العكبر ( البروبليس )',
        price: 7.99,
        originalPrice: 10.66,
        image: 'https://cdn.salla.sa/QmlwY/6PaI44cDu0vIeCKNdr9xe6jg23oOkZ0HhllsS5gm.jpg',
        category: 'special',
        description: 'مسحوق العكبر الطبيعي'
    },
    {
        id: 5,
        name: 'عسل السدر الحضرمي الملكي 1 كجم',
        price: 93.26,
        originalPrice: 111.91,
        image: 'https://cdn.salla.sa/QmlwY/wXkVA9FjTMrTviY7EMBk7iy34eWt4KI9pRecgNmv.jpg',
        category: 'honey',
        description: 'عسل سدر حضرمي ملكي'
    },
    {
        id: 6,
        name: 'عسل زهرة حبة البركة 1 كجم',
        price: 23.98,
        originalPrice: 31.97,
        image: 'https://cdn.salla.sa/QmlwY/6oqJcV8JxIHsKw76VBVPmXFF2J96u5ZhCsLbsTUf.jpg',
        category: 'honey',
        description: 'عسل حبة البركة 1 كيلو جرام'
    },
    {
        id: 7,
        name: 'زبيب أسود يمني',
        price: 19.98,
        originalPrice: 26.65,
        image: 'https://cdn.salla.sa/QmlwY/FhENC9kRv6LmT7n3rGiPTw1uKem23omhM3GQaItv.jpg',
        category: 'nuts',
        description: 'زبيب اسود دماجي درجة أولى'
    },
    {
        id: 8,
        name: 'لوز خولاني جبري درجة أولى',
        price: 79.94,
        originalPrice: 93.26,
        image: 'https://cdn.salla.sa/QmlwY/5vqQWXXsNHRKMbs1wBGx25IcUC9QzGRtsmWLKDmA.jpg',
        category: 'nuts',
        description: 'لوز خولاني جبري'
    },
    {
        id: 9,
        name: 'عسل السدر الحضرمي فاخر 7 كجم',
        price: 519.59,
        originalPrice: 612.84,
        image: 'https://cdn.salla.sa/QmlwY/WE4UIgVhmTa8oqLJ4BL31dIpnDvErrGIfEeEBYGY.jpg',
        category: 'honey',
        description: 'عسل السدر الحضرمي فاخر'
    },
    {
        id: 10,
        name: 'عسل مجرى (العسل الأبيض القرقيزي) 1 كجم',
        price: 42.63,
        originalPrice: 56.38,
        image: 'https://cdn.salla.sa/QmlwY/aiPFiWkQ2zVykxCRBpfdqem3oljAcTllQcMD42Cn.jpg',
        category: 'honey',
        description: 'عسل مجرى 1 كيلو جرام'
    },
    {
        id: 11,
        name: 'عسل السدر البري الفاخر 1 كجم',
        price: 145.99,
        originalPrice: 178.35,
        image: 'https://cdn.salla.sa/QmlwY/DoJ0npXRe2gzoeLVQh9GTVN1KJJ4qTPlZzsnyXBF.jpg',
        category: 'honey',
        description: 'عسل سدر بري من أعالي الجبال'
    },
    {
        id: 12,
        name: 'عسل الأكاسيا الملكي 1 كجم',
        price: 98.50,
        originalPrice: 125.00,
        image: 'https://cdn.salla.sa/QmlwY/ZtYIw6rpSzSqBaRMrctKXd95fBBUXDDVrHJX6cA4.jpg',
        category: 'honey',
        description: 'عسل أكاسيا من أفضل المناحل'
    },
    {
        id: 13,
        name: 'عسل الزعتر والعسل البري 500 جم',
        price: 45.75,
        originalPrice: 55.00,
        image: 'https://cdn.salla.sa/QmlwY/6oqJcV8JxIHsKw76VBVPmXFF2J96u5ZhCsLbsTUf.jpg',
        category: 'honey',
        description: 'خليط فريد من العسل الطبيعي'
    },
    {
        id: 14,
        name: 'عسل الشهد والعسل الملكي 750 جم',
        price: 89.99,
        originalPrice: 110.00,
        image: 'https://cdn.salla.sa/QmlwY/211b53d7-7758-472f-9b5a-f06efe52d007-500x500-UlsczXe307QLaHEVbZUP8pgrZGXu08mxifVV2sou.jpg',
        category: 'honey',
        description: 'مزيج من أجود أنواع العسل'
    },
    {
        id: 15,
        name: 'عسل السُدرة الحضرمية الفاخرة 1 كجم',
        price: 135.50,
        originalPrice: 165.00,
        image: 'https://cdn.salla.sa/QmlwY/WE4UIgVhmTa8oqLJ4BL31dIpnDvErrGIfEeEBYGY.jpg',
        category: 'honey',
        description: 'أفضل عسل حضرمي محصول خاص'
    },
    {
        id: 16,
        name: 'عسل السمر اليمني المميز 1 كجم',
        price: 125.00,
        originalPrice: 150.00,
        image: 'https://cdn.salla.sa/QmlwY/gOVhz1rzdKWYc1RousysxWi75yazxA03y00bAqB9.jpg',
        category: 'honey',
        description: 'عسل سمر فاخر من أفضل الأشجار'
    },
    {
        id: 17,
        name: 'عسل الحنطة والشعير 500 جم',
        price: 35.99,
        originalPrice: 45.00,
        image: 'https://cdn.salla.sa/QmlwY/6oqJcV8JxIHsKw76VBVPmXFF2J96u5ZhCsLbsTUf.jpg',
        category: 'honey',
        description: 'عسل من حقول الحبوب الطبيعية'
    },
    {
        id: 18,
        name: 'عسل البرسيم والقلقل 1 كجم',
        price: 52.00,
        originalPrice: 65.00,
        image: 'https://cdn.salla.sa/QmlwY/aiPFiWkQ2zVykxCRBpfdqem3oljAcTllQcMD42Cn.jpg',
        category: 'honey',
        description: 'عسل من أزهار البرسيم النقي'
    },
    {
        id: 19,
        name: 'زبيب رازقي درجة أولى VIP 500 جم',
        price: 31.97,
        originalPrice: 39.97,
        image: 'https://cdn.salla.sa/QmlwY/e1nkd91tT05y80fJB7N9eFOpAUvrMbwjrfO0BpsS.jpg',
        category: 'nuts',
        description: 'أفضل أنواع الزبيب الرازقي'
    },
    {
        id: 20,
        name: 'زبيب بياض يمني درجة أولى 500 جم',
        price: 42.63,
        originalPrice: 45.30,
        image: 'https://cdn.salla.sa/QmlwY/Uae0jKrPFGb3XZ9Hnv7xGqTmscGT3jxhKhkaj2wV.jpg',
        category: 'nuts',
        description: 'زبيب بياض يمني من أفضل الأصناف'
    },
    {
        id: 21,
        name: 'لوز خولاني مقشر 500 جم',
        price: 89.95,
        originalPrice: 110.00,
        image: 'https://cdn.salla.sa/QmlwY/5vqQWXXsNHRKMbs1wBGx25IcUC9QzGRtsmWLKDmA.jpg',
        category: 'nuts',
        description: 'لوز خولاني مقشر جودة عالية'
    },
    {
        id: 22,
        name: 'لوز بري جبلي 750 جم',
        price: 125.50,
        originalPrice: 155.00,
        image: 'https://cdn.salla.sa/QmlwY/5vqQWXXsNHRKMbs1wBGx25IcUC9QzGRtsmWLKDmA.jpg',
        category: 'nuts',
        description: 'لوز بري من الجبال العالية'
    },
    {
        id: 23,
        name: 'فستق حلبي فاخر 500 جم',
        price: 95.75,
        originalPrice: 120.00,
        image: 'https://cdn.salla.sa/QmlwY/5vqQWXXsNHRKMbs1wBGx25IcUC9QzGRtsmWLKDmA.jpg',
        category: 'nuts',
        description: 'فستق حلبي مختار من أفضل الأنواع'
    },
    {
        id: 24,
        name: 'تمر العجوة الممتاز 1 كجم',
        price: 48.50,
        originalPrice: 60.00,
        image: 'https://cdn.salla.sa/QmlwY/FhENC9kRv6LmT7n3rGiPTw1uKem23omhM3GQaItv.jpg',
        category: 'nuts',
        description: 'تمر عجوة مميز من المدينة'
    },
    {
        id: 25,
        name: 'زيت السمسم البكر  320 مل',
        price: 95.99,
        originalPrice: 120.00,
        image: './الزيوت/Screenshot 2025-12-04 064737.png',
        category: 'oils',
        description: 'زيت سمسم البكر طبيعي نقي'
    },
    {
        id: 26,
        name: 'زيت الحبة  السوداء 500 مل',
        price: 39.99,
        originalPrice: 50.00,
        image: './الزيوت/Screenshot 2025-12-04 065512.png',
        category: 'oils',
        description: 'زيت  طبيعي 100% من  الحبة السوداء'
    },
    {
        id: 27,
        name: 'زيت الأركان العضوي  100 مل',
        price: 65.50,
        originalPrice: 80.00,
        image: './الزيوت/Screenshot 2025-12-04 065145.png',
        category: 'oils',
        description: 'زيت أركان عضوي 100% من المغرب'
    },
    {
        id: 28,
        name: 'زيت الزيتون البكر الممتاز  500 مل',
        price: 79.99,
        originalPrice: 99.00,
        image: './الزيوت/Screenshot 2025-12-04 064309.png',
        category: 'oils',
        description: 'زيت زيتون بكر عالي الجودة'
    },
    {
        id: 29,
        name: 'زيت  الخروع الطبيعي  500 مل',
        price: 55.50,
        originalPrice: 70.00,
        image: './الزيوت/Screenshot 2025-12-04 064046.png',
        category: 'oils',
        description: 'زيت خروع طبيعي  من افضل المصادر'
    },
    {
        id: 30,
        name: 'زيت جوز الهند الطبيعي 300 مل',
        price: 52.00,
        originalPrice: 65.00,
        image: './الزيوت/Screenshot 2025-12-04 065358.png',
        category: 'oils',
        description: 'زيت جوز هند طبيعي من أفضل المصادر'
    },
    {
        id: 31,
        name: 'غذاء الملكات الملكي 50 جم',
        price: 89.99,
        originalPrice: 120.00,
        image: 'https://cdn.salla.sa/QmlwY/6PaI44cDu0vIeCKNdr9xe6jg23oOkZ0HhllsS5gm.jpg',
        category: 'special',
        description: 'غذاء الملكات النقي الممتاز'
    },
    {
        id: 32,
        name: 'حبوب اللقاح الطبيعية 500 جم',
        price: 65.00,
        originalPrice: 85.00,
        image: 'https://cdn.salla.sa/QmlwY/6oqJcV8JxIHsKw76VBVPmXFF2J96u5ZhCsLbsTUf.jpg',
        category: 'special',
        description: 'حبوب لقاح طازة من خلايا النحل'
    },
    {
        id: 33,
        name: 'طلع النخيل الممتاز 250 جم',
        price: 48.50,
        originalPrice: 60.00,
        image: 'https://cdn.salla.sa/QmlwY/aiPFiWkQ2zVykxCRBpfdqem3oljAcTllQcMD42Cn.jpg',
        category: 'special',
        description: 'طلع نخيل مختار من أفضل المصادر'
    },
    {
        id: 34,
        name: 'شمع العسل الطبيعي 100 جم',
        price: 35.00,
        originalPrice: 45.00,
        image: 'https://cdn.salla.sa/QmlwY/LqoL5gan7IGsNFIIUJ4eTplqVhInxIJ0umAm0vMG.jpg',
        category: 'special',
        description: 'شمع عسل طبيعي نقي'
    },
    {
        id: 35,
        name: 'بودرة الجينسج الأحمر 100 جم',
        price: 62.50,
        originalPrice: 80.00,
        image: 'https://cdn.salla.sa/QmlwY/6oqJcV8JxIHsKw76VBVPmXFF2J96u5ZhCsLbsTUf.jpg',
        category: 'special',
        description: 'بودرة جينسج أحمر طبيعي'
    },
    {
        id: 36,
        name: 'مزيج العسل والمكسرات الفاخر 800 جم',
        price: 155.00,
        originalPrice: 190.00,
        image: 'https://cdn.salla.sa/QmlwY/211b53d7-7758-472f-9b5a-f06efe52d007-500x500-UlsczXe307QLaHEVbZUP8pgrZGXu08mxifVV2sou.jpg',
        category: 'honey',
        description: 'مزيج فاخر من أفضل العسل والمكسرات'
    },
    {
        id: 37,
        name: 'عسل الحنطة الذهبي 1 كجم',
        price: 78.99,
        originalPrice: 99.00,
        image: 'https://cdn.salla.sa/QmlwY/aiPFiWkQ2zVykxCRBpfdqem3oljAcTllQcMD42Cn.jpg',
        category: 'honey',
        description: 'عسل من أزهار الحنطة الذهبية'
    },
    {
        id: 38,
        name: 'عسل الأجاركوس الملكي 500 جم',
        price: 88.00,
        originalPrice: 110.00,
        image: 'https://cdn.salla.sa/QmlwY/DoJ0npXRe2gzoeLVQh9GTVN1KJJ4qTPlZzsnyXBF.jpg',
        category: 'honey',
        description: 'عسل أجاركوس من الأشجار الجبلية'
    },
    {
        id: 39,
        name: 'عسل الجبل الملكي 2 كجم',
        price: 245.99,
        originalPrice: 310.00,
        image: 'https://cdn.salla.sa/QmlwY/WE4UIgVhmTa8oqLJ4BL31dIpnDvErrGIfEeEBYGY.jpg',
        category: 'honey',
        description: 'عسل جبلي نادر وفاخر'
    },
    {
        id: 40,
        name: 'عسل الصيفي المميز 750 جم',
        price: 99.50,
        originalPrice: 125.00,
        image: 'https://cdn.salla.sa/QmlwY/a99e849d-732c-47a8-a4e5-0ea52c189171-500x500-GjR1LpwoA2qazDE2CugGrGpbEk4LZyMNDHaUkpLn.jpg',
        category: 'honey',
        description: 'عسل صيفي من أفضل المراعي'
    },
    {
        id: 41,
        name: 'زبيب السلطاني الفاخر 1 كجم',
        price: 79.99,
        originalPrice: 100.00,
        image: 'https://cdn.salla.sa/QmlwY/e1nkd91tT05y80fJB7N9eFOpAUvrMbwjrfO0BpsS.jpg',
        category: 'nuts',
        description: 'زبيب سلطاني عالي الجودة'
    },
    {
        id: 42,
        name: 'لوز أمريكي مختار 1 كجم',
        price: 145.00,
        originalPrice: 180.00,
        image: 'https://cdn.salla.sa/QmlwY/5vqQWXXsNHRKMbs1wBGx25IcUC9QzGRtsmWLKDmA.jpg',
        category: 'nuts',
        description: 'لوز أمريكي من أفضل الأصناف'
    },
    {
        id: 43,
        name: 'كاجو مشوي مملح 500 جم',
        price: 65.00,
        originalPrice: 85.00,
        image: 'https://cdn.salla.sa/QmlwY/5vqQWXXsNHRKMbs1wBGx25IcUC9QzGRtsmWLKDmA.jpg',
        category: 'nuts',
        description: 'كاجو مشوي بطريقة تقليدية'
    },
    {
        id: 44,
        name: 'جوز عين الجمل 500 جم',
        price: 55.00,
        originalPrice: 70.00,
        image: 'https://cdn.salla.sa/QmlwY/FhENC9kRv6LmT7n3rGiPTw1uKem23omhM3GQaItv.jpg',
        category: 'nuts',
        description: 'جوز عين الجمل من أفضل المصادر'
    },
    {
        id: 45,
        name: 'صنوبر يمني فاخر 250 جم',
        price: 125.00,
        originalPrice: 155.00,
        image: 'https://cdn.salla.sa/QmlwY/5vqQWXXsNHRKMbs1wBGx25IcUC9QzGRtsmWLKDmA.jpg',
        category: 'nuts',
        description: 'صنوبر يمني من أعالي الجبال'
    },
    {
        id: 31,
        name: 'زيت اللوز الحلو الممتاز 300 مل',
        price: 62.99,
        originalPrice: 78.00,
        image: './الزيوت/Screenshot 2025-12-04 063926.png',
        category: 'oils',
        description: 'زيت اللوز الحلو النقي والفاخر'
    },
    {
        id: 32,
        name: 'زيت بذرة الرمان    40 مل',
        price: 75.50,
        originalPrice: 95.00,
        image: './الزيوت/Screenshot 2025-12-04 063716.png',
        category: 'oils',
        description: 'زيت رمان مضغوط بارد طبيعي'
    },
    {
        id: 49,
        name: 'مسحوق الكركم الطبيعي 100 جم',
        price: 22.50,
        originalPrice: 30.00,
        image: 'https://cdn.salla.sa/QmlwY/6PaI44cDu0vIeCKNdr9xe6jg23oOkZ0HhllsS5gm.jpg',
        category: 'special',
        description: 'مسحوق كركم طبيعي من الهند'
    },
    {
        id: 50,
        name: 'عسل عرعر الملكي الفاخر 1 كجم',
        price: 188.99,
        originalPrice: 235.00,
        image: 'https://cdn.salla.sa/QmlwY/48Tn5OzvBeg7NOY4KWBcotdgpfSalXEovtYKbmJ0.jpg',
        category: 'honey',
        description: 'عسل عرعر من أعالي الجبال'
    },
    {
        id: 33,
        name: 'زيت حبة البركة الطبيعي 250 مل',
        price: 42.00,
        originalPrice: 55.00,
        image: './الزيوت/Screenshot 2025-12-04 065646.png',
        category: 'oils',
        description: 'زيت حبة البركة النقي'
    }
];

function displayProducts(category = 'all') {
    const container = document.querySelector('.products-grid');
    if (!container) return;

    let filtered = allProducts;
    if (category !== 'all') {
        filtered = allProducts.filter(p => p.category === category);
    }

    let html = '';
    filtered.forEach(product => {
        html += `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-desc">${product.description}</p>
                    <div class="product-price">
                        <span class="price">${product.price} USD</span>
                        <span class="original-price">${product.originalPrice} USD</span>
                    </div>
                    <button class="add-to-cart" onclick="addToCart('${product.name}', ${product.price})">أضف للسلة</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

function filterProducts() {
    const categoryFilter = document.querySelector('#categoryFilter');
    const priceFilter = document.querySelector('#priceFilter');
    const sortFilter = document.querySelector('#sortFilter');
    
    let filtered = allProducts;
    
    if (categoryFilter) {
        const category = categoryFilter.value;
        if (category !== 'all') {
            filtered = filtered.filter(p => p.category === category);
        }
    }
    
    if (priceFilter) {
        const priceRange = priceFilter.value;
        if (priceRange !== 'all') {
            if (priceRange === '0-50') {
                filtered = filtered.filter(p => p.price < 50);
            } else if (priceRange === '50-100') {
                filtered = filtered.filter(p => p.price >= 50 && p.price < 100);
            } else if (priceRange === '100-200') {
                filtered = filtered.filter(p => p.price >= 100 && p.price < 200);
            } else if (priceRange === '200+') {
                filtered = filtered.filter(p => p.price >= 200);
            }
        }
    }
    
    if (sortFilter) {
        const sortType = sortFilter.value;
        if (sortType === 'price-low') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortType === 'price-high') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (sortType === 'name') {
            filtered.sort((a, b) => b.name.localeCompare(a.name, 'ar'));
        }
    }
    
    displayFilteredProducts(filtered);
}

function searchProducts() {
    const searchInput = document.querySelector('#searchInput');
    if (!searchInput) return;
    
    const query = searchInput.value.toLowerCase();
    let filtered = allProducts.filter(p => 
        p.name.includes(query) || 
        p.description.includes(query)
    );
    
    displayFilteredProducts(filtered);
}

function displayFilteredProducts(products) {
    const container = document.querySelector('.products-grid');
    if (!container) return;

    if (products.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;">لا توجد منتجات مطابقة</div>';
        return;
    }

    let html = '';
    products.forEach(product => {
        html += `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-desc">${product.description}</p>
                    <div class="product-price">
                        <span class="price">${product.price} USD</span>
                        <span class="original-price">${product.originalPrice} USD</span>
                    </div>
                    <button class="add-to-cart" onclick="addToCart('${product.name}', ${product.price})">أضف للسلة</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

function filterByCategory(category) {
    let filtered = allProducts;
    
    if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }
    
    homeDisplayProducts(filtered);
    
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase().includes(category) || (category === 'all' && btn.textContent.includes('جميع'))) {
            btn.classList.add('active');
        }
    });
}

function homeSearchProducts() {
    const searchInput = document.querySelector('#homeSearch');
    if (!searchInput) return;
    
    const query = searchInput.value.toLowerCase();
    let filtered = allProducts.filter(p => 
        p.name.includes(query) || 
        p.description.includes(query)
    );
    
    homeDisplayProducts(filtered);
}

function homeFilterProducts() {
    const categoryFilter = document.querySelector('#homeCategory');
    const priceFilter = document.querySelector('#homePrice');
    
    let filtered = allProducts;
    
    if (categoryFilter) {
        const category = categoryFilter.value;
        if (category !== 'all') {
            filtered = filtered.filter(p => p.category === category);
        }
    }
    
    if (priceFilter) {
        const priceRange = priceFilter.value;
        if (priceRange !== 'all') {
            if (priceRange === '0-50') {
                filtered = filtered.filter(p => p.price < 50);
            } else if (priceRange === '50-100') {
                filtered = filtered.filter(p => p.price >= 50 && p.price < 100);
            } else if (priceRange === '100-200') {
                filtered = filtered.filter(p => p.price >= 100 && p.price < 200);
            } else if (priceRange === '200+') {
                filtered = filtered.filter(p => p.price >= 200);
            }
        }
    }
    
    homeDisplayProducts(filtered);
}

function homeDisplayProducts(products) {
    const container = document.querySelector('.featured-section .products-grid');
    if (!container) return;

    if (products.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;">لا توجد منتجات مطابقة</div>';
        return;
    }

    let html = '';
    products.slice(0, 8).forEach(product => {
        html += `
            <div class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-desc">${product.description}</p>
                    <div class="product-price">
                        <span class="price">${product.price} USD</span>
                        <span class="original-price">${product.originalPrice} USD</span>
                    </div>
                    <button class="add-to-cart" onclick="addToCart('${product.name}', ${product.price})">أضف للسلة</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

function populateDropdownMenu() {
    const categories = {
        honey: document.getElementById('honeyProducts'),
        special: document.getElementById('specialProducts'),
        oils: document.getElementById('oilsProducts'),
        nuts: document.getElementById('nutsProducts')
    };
    
    for (const [category, container] of Object.entries(categories)) {
        if (!container) continue;
        
        const categoryProducts = allProducts.filter(p => p.category === category).slice(0, 6);
        let html = '';
        categoryProducts.forEach(product => {
            html += `<a href="products.html?cat=${category}" title="${product.name}">${product.name}</a>`;
        });
        container.innerHTML = html;
    }
}

function populateCategoryDropdowns() {
    const categories = {
        'honey': 'honey-dropdown',
        'special': 'special-dropdown',
        'oils': 'oils-dropdown',
        'nuts': 'nuts-dropdown'
    };
    
    for (const [category, dropdownId] of Object.entries(categories)) {
        const dropdown = document.getElementById(dropdownId);
        if (!dropdown) continue;
        
        const categoryProducts = allProducts.filter(p => p.category === category).slice(0, 8);
        let html = '';
        categoryProducts.forEach(product => {
            html += `<a href="products.html?cat=${category}" class="category-dropdown-item">${product.name}</a>`;
        });
        dropdown.innerHTML = html;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    initCart();
    populateDropdownMenu();
    populateCategoryDropdowns();
    
    if (document.querySelector('.products-grid')) {
        displayProducts();
    }

    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('cat');
    if (category) {
        const categoryFilter = document.querySelector('#categoryFilter');
        if (categoryFilter) {
            categoryFilter.value = category;
            displayProducts(category);
        }
    }

    if (document.querySelector('.slider-item')) {
        setInterval(autoSlide, 5000);
    }
});

function toggleCategoryMenu() {
    const menu = document.getElementById('categoriesFilterMenu');
    if (menu) {
        menu.classList.toggle('mobile-open');
    }
}

function closeCategoryMenu() {
    const menu = document.getElementById('categoriesFilterMenu');
    if (menu) {
        menu.classList.remove('mobile-open');
    }
}
