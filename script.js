const products = [
    { id: 1, name: "أسمنت أسمر العسكري", price: 3900, img: "1772101763493.png", unit: "طن", type: "main", desc: "أقوى أنواع الأسمنت للخرسانة والأساسات الصعبة." },
    { id: 2, name: "أسمنت أبيض سوبر سيناء", price: 6600, img: "1772108604470.png", unit: "طن", type: "main", desc: "بياض ناصع وقوة تحمل للواجهات والديكورات." },
    { id: 3, name: "جبس نجمة سيناء", price: 3000, img: "1772102309114.png", unit: "طن", type: "main", desc: "جبس سريع التصلب وممتاز لأعمال المحارة." },
    { id: 4, name: "جبس المعمار", price: 2500, img: "1772103413723.png", unit: "طن", type: "main", desc: "جبس اقتصادي عالي الجودة لجميع الأغراض." },
    { id: 5, name: "جير مطفي طرة", price: 2250, img: "1772104038503.png", unit: "طن", type: "main", desc: "جير مطفي ممتاز لأعمال البناء التقليدية." },
    { id: 6, name: "حديد تسليح", price: 36000, img: "1772098405611.png", unit: "طن", type: "main", desc: "حديد تسليح مطابق للمواصفات الهندسية لجميع المنشآت." },
    { id: 7, name: "حديد سلاسل", price: 40000, img: "1772094259154.png", unit: "طن", type: "main", desc: "حديد سلاسل شديد المتانة للشدادات والمقاولات." },
    { id: 8, name: "طوب أبيض (أجري)", price: 2300, img: "1772096544841.png", unit: "1000 طوبة", type: "main", desc: "طوب خفيف الوزن وعازل ممتاز للحرارة والصوت." },
    { id: 9, name: "طوب أحمر", price: 1600, img: "1772096797178.png", unit: "1000 طوبة", type: "main", desc: "الطوب الأحمر الكلاسيكي للبناء المتين." },
    { id: 10, name: "زلط ثن", price: 400, img: "1772110754920.png", unit: "متر", type: "main", desc: "زلط نظيف للخلطات الخرسانية." },
    { id: 11, name: "شكارة أسمنت أسمر", price: 195, img: "1772101763493.png", unit: "شكارة", type: "retail", desc: "شكارة أسمنت العسكري (تجزئة)." },
    { id: 12, name: "شكارة أسمنت أبيض", price: 265, img: "1772108604470.png", unit: "شكارة", type: "retail", desc: "شكارة أسمنت أبيض سيناء (تجزئة)." },
    { id: 13, name: "شكارة جبس نجمة", price: 90, img: "1772102309114.png", unit: "شكارة", type: "retail", desc: "شكارة جبس نجمة سيناء (تجزئة)." },
    { id: 14, name: "شكارة جبس معمار", price: 75, img: "1772103413723.png", unit: "شكارة", type: "retail", desc: "شكارة جبس المعمار (تجزئة)." },
    { id: 15, name: "شكارة جير", price: 45, img: "1772104038503.png", unit: "شكارة", type: "retail", desc: "شكارة جير طرة مطفي (تجزئة)." },
    { id: 16, name: "عتب (120سم)", price: 120, img: "1772113643987.png", unit: "قطعة", type: "retail", desc: "عتب خرساني جاهز ومتين للأبواب والشبابيك." }
];

let cartList = [];
new WOW().init();

function showToast(message, type = 'error') {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${type === 'error' ? '⚠️' : '✅'}</span> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => { toast.classList.add("fade-out"); setTimeout(() => toast.remove(), 300); }, 3000);
}

function toggleMenu() { document.getElementById("side-menu").classList.toggle("hidden"); }

function checkLoginStatus() {
    const savedUser = localStorage.getItem('salmy_user');
    const welcomeMenu = document.getElementById("user-welcome-menu");
    const logoutLink = document.getElementById("logout-link");
    if (savedUser) {
        welcomeMenu.innerText = `أهلاً بك، ${savedUser.split('@')[0]}`;
        document.getElementById("client-name").value = savedUser.split('@')[0];
        logoutLink.style.display = "block";
    } else {
        welcomeMenu.innerText = `أهلاً بك يا زائر`;
        document.getElementById("client-name").value = "";
        logoutLink.style.display = "none";
    }
}

function openLoginModal() { document.getElementById("login-modal").classList.remove("hidden"); }
function closeLoginModal() { document.getElementById("login-modal").classList.add("hidden"); }
function performSystemLogin() {
    const user = document.getElementById("login-user").value.trim();
    if (user.length < 3) { showToast("الرجاء كتابة اسم مستخدم صحيح"); return; }
    localStorage.setItem('salmy_user', user);
    closeLoginModal(); checkLoginStatus(); showToast("تم تسجيل الدخول بنجاح", "success");
}
function logout() { localStorage.removeItem('salmy_user'); checkLoginStatus(); showToast("تم تسجيل الخروج", "success"); }

function openGoogleStep1() { closeLoginModal(); document.getElementById("google-modal").classList.remove("hidden"); document.getElementById("google-step-1").classList.remove("hidden"); document.getElementById("google-step-2").classList.add("hidden");}
function closeGoogleModal() { document.getElementById("google-modal").classList.add("hidden"); }
function goToGoogleStep2() {
    const email = document.getElementById("google-email").value.trim();
    if (!email.includes('@')) { showToast("بريد غير صحيح"); return; }
    document.getElementById("display-google-email").innerText = email;
    document.getElementById("google-step-1").classList.add("hidden");
    document.getElementById("google-step-2").classList.remove("hidden");
}
function backToGoogleStep1() { document.getElementById("google-step-2").classList.add("hidden"); document.getElementById("google-step-1").classList.remove("hidden");}
function submitGoogleLogin() {
    localStorage.setItem('salmy_user', document.getElementById("google-email").value.trim());
    closeGoogleModal(); checkLoginStatus(); showToast("تم الدخول بحساب جوجل", "success");
}

window.onload = () => { checkLoginStatus(); renderPage(); };

function renderPage() {
    const mainGrid = document.getElementById("main-grid");
    const retailGrid = document.getElementById("retail-grid");
    mainGrid.innerHTML = ""; retailGrid.innerHTML = "";
    products.forEach((p, index) => {
        let delay = (index % 4) * 0.1;
        const cardHTML = `
            <div class="item-card wow animate__fadeInUp" data-wow-delay="${delay}s" onclick="openFolder(${p.id})">
                <div class="card-content">
                    <span class="unit-tag">${p.unit}</span>
                    <img src="${p.img}">
                    <h3>${p.name}</h3>
                    <div class="price-row">${p.price} ج.م</div>
                    <div class="qty-control" onclick="event.stopPropagation()">
                        <button class="qty-btn-outline" onclick="changeQtyInCard(${p.id}, -1)">-</button>
                        <span id="qty-card-${p.id}" class="qty-val">1</span>
                        <button class="qty-btn-outline" onclick="changeQtyInCard(${p.id}, 1)">+</button>
                    </div>
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${p.id})">إضافة للسلة 🛒</button>
                </div>
            </div>`;
        const target = p.type === "main" ? mainGrid : retailGrid;
        target.innerHTML += cardHTML;
    });
}

function changeQtyInCard(id, delta) {
    const el = document.getElementById(`qty-card-${id}`);
    let val = parseInt(el.innerText) + delta;
    if (val < 1) val = 1; el.innerText = val;
}

function openFolder(id) {
    const p = products.find(i => i.id === id);
    document.getElementById("product-folder-content").innerHTML = `
        <img src="${p.img}" style="width:100%; height:160px; object-fit:contain; background:#fff; border-radius:10px; margin-bottom:15px; padding:10px;">
        <h2 style="color:#fff; margin-bottom:10px; font-size:20px;">${p.name}</h2>
        <p style="color:var(--text-muted); font-size:14px; margin-bottom:15px;">${p.desc}</p>
        <p style="font-size:22px; color:var(--gold-matte); font-weight:bold; margin-bottom:15px;">${p.price} ج.م / ${p.unit}</p>
        <button class="btn-primary" style="width:100%" onclick="addToCartFromModal(${p.id}); closeDetails();">إضافة للسلة 🛒</button>`;
    document.getElementById("details-modal").classList.remove("hidden");
    gsap.fromTo(".details-view", { scale: 0.5, opacity: 0 }, { duration: 0.4, scale: 1, opacity: 1, ease: "back.out" });
}

// الكود ده اللي هيشغل زرار الغلط X عشان يقفل النافذة بشكل سليم
function closeDetails() { document.getElementById("details-modal").classList.add("hidden"); }

// 🤖 ذكاء زيكو الجبار الجديد 🤖
function toggleAIChat() {
    const chatBox = document.getElementById("ai-chat-box");
    if(chatBox.classList.contains("hidden")) {
        chatBox.classList.remove("hidden");
        gsap.fromTo(chatBox, {y: 50, opacity: 0}, {duration: 0.3, y: 0, opacity: 1});
    } else { chatBox.classList.add("hidden"); }
}

function handleAIKey(e) { if(e.key === 'Enter') sendAIMessage(); }

function sendAIMessage() {
    const input = document.getElementById("ai-input");
    const text = input.value.trim().toLowerCase();
    if(text === "") return;
    
    const chatBody = document.getElementById("ai-messages");
    chatBody.innerHTML += `<div class="user-msg">${text}</div>`;
    input.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;
    
    const typingId = "typing-" + Date.now();
    chatBody.innerHTML += `<div id="${typingId}" style="color:var(--text-muted); font-size:12px; font-style:italic;">زيكو بيكتب...</div>`;
    chatBody.scrollTop = chatBody.scrollHeight;
    
    setTimeout(() => {
        document.getElementById(typingId).remove();
        chatBody.innerHTML += `<div class="ai-msg">${getAIResponse(text)}</div>`;
        chatBody.scrollTop = chatBody.scrollHeight;
    }, 1200);
}

function getAIResponse(text) {
    if (text.includes("اسمك") || text.includes("انت مين")) return "أنا زيكو، المساعد الذكي لمحلات الحاج سلمي. اقدر أساعدك في إيه؟";
    if (text.includes("طقس") || text.includes("جو") || text.includes("مطر")) return "الجو في بئر العبد حالياً ممتاز ومناسب جداً لأعمال البناء والصبة. توكل على الله واطلب!";
    if (text.includes("يوم ايه") || text.includes("النهارده") || text.includes("تاريخ")) {
        const days = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
        return `النهارده ${days[new Date().getDay()]} يا هندسة، يوم رزق وبركة إن شاء الله!`;
    }
    if (text.includes("صلاحي") || text.includes("يبوظ") || text.includes("ينتهي") || text.includes("تخزين") || text.includes("فاسد")) {
        if (text.includes("اسمنت") || text.includes("أسمنت")) return "صلاحية الأسمنت من 6 أسابيع لـ 3 شهور بالكتير من الإنتاج، ابعده عن الرطوبة والأرضية عشان ميشكش (ينشف). اطلب على قد الشغل أفضل!";
        if (text.includes("جبس")) return "الجبس بيعيش أطول، ممكن يكمل لـ 6 شهور لو متقفل كويس ومرفوع عن الأرض وبعيد عن الميه.";
        if (text.includes("حديد")) return "الحديد ملوش تاريخ صلاحية، بس لو اتعرض لميه كتير هيصدي وممكن يضعف. غطيه بمشمع دايماً.";
        return "مواد البناء (الأسمنت والجبس) صلاحيتها من شهر ونص لـ 3 شهور، وأهم حاجة التخزين الجاف.";
    }
    if (text.includes("اخبار") || text.includes("عامل") || text.includes("كيفك") || text.includes("ازيك")) return "الحمد لله يا غالي، أنا هنا جاهز أرد على استفساراتك وأجهزلك أحسن خامات.";
    if (text.includes("شكرا") || text.includes("حبيبي") || text.includes("تسلم")) return "تحت أمرك يا هندسة في أي وقت، يومك سعيد!";
    
    if (text.includes("حديد") || text.includes("تسليح")) {
        let hPrice = products.find(p => p.id === 6).price;
        let sPrice = products.find(p => p.id === 7).price;
        return `الحديد متوفر! التسليح بـ ${hPrice} للطن والسلاسل بـ ${sPrice} ج.م.`;
    }
    if (text.includes("اسمنت") || text.includes("أسمنت")) {
        let asm = products.find(p => p.id === 1).price;
        let aby = products.find(p => p.id === 2).price;
        return `الأسمنت الأسمر بـ ${asm} والأبيض بـ ${aby} للطن.`;
    }
    if (text.includes("طوب")) {
        let ah = products.find(p => p.id === 9).price;
        let ab = products.find(p => p.id === 8).price;
        return `الطوب الأحمر بـ ${ah} ج.م للألف، والأبيض العازل بـ ${ab} ج.م.`;
    }
    if (text.includes("توصيل") || text.includes("نقل")) return "عندنا عربيات بتوصل لجميع قرى بئر العبد لحد باب الموقع.";
    if (text.includes("تقسيط") || text.includes("قسط")) return "متاح تقسيط مريح، كلمنا على 01016833267 للتفاصيل.";
    
    return "سؤالك حلو! أنا بساعدك في مواد البناء (الأسعار، التوصيل، التقسيط، صلاحية الخامات، حالة الطقس). تحب تسأل عن إيه؟";
}

function addToCart(pid) {
    const p = products.find(i => i.id === pid);
    const qtyToAdd = parseInt(document.getElementById(`qty-card-${pid}`).innerText);
    processAddToCart(p, qtyToAdd);
}

function addToCartFromModal(pid) {
    const p = products.find(i => i.id === pid);
    processAddToCart(p, 1);
}

function processAddToCart(product, qty) {
    const existingItem = cartList.find(item => item.id === product.id);
    if (existingItem) { existingItem.qty += qty; } else { cartList.push({ ...product, qty: qty }); }
    updateCartCounter(); 
    showAddSuccessModal(product, qty);
}

function showAddSuccessModal(product, qty) {
    document.getElementById("added-product-info").innerText = `${product.name} (الكمية: ${qty})`;
    document.getElementById("add-success-modal").classList.remove("hidden");
}
function closeAddSuccessModal() { document.getElementById("add-success-modal").classList.add("hidden"); }
function updateCartCounter() { document.getElementById("cart-counter").innerText = cartList.reduce((sum, item) => sum + item.qty, 0); }

function openCartFullscreen() {
    closeAddSuccessModal(); updateCartUI();
    const overlay = document.getElementById("cart-fullscreen-overlay");
    overlay.classList.remove("hidden");
    gsap.fromTo(".cart-container-box", { y: "100%", opacity: 0 }, { duration: 0.4, y: "0%", opacity: 1, ease: "power3.out" });
}

function closeCartFullscreen() {
    gsap.to(".cart-container-box", { duration: 0.3, y: "100%", opacity: 0, ease: "power3.in", onComplete: () => {
        document.getElementById("cart-fullscreen-overlay").classList.add("hidden");
    }});
}

function updateCartUI() {
    const list = document.getElementById("items-in-cart");
    list.innerHTML = ""; let sum = 0;
    if (cartList.length === 0) {
        list.innerHTML = `<div style="text-align:center; padding:80px 0; color:var(--text-muted);"><span style="font-size:60px;">🛍️</span><p style="font-size:22px; margin-top:15px;">السلة فارغة حالياً</p></div>`;
    } else {
        cartList.forEach((it, idx) => {
            const itemTotal = it.price * it.qty; sum += itemTotal;
            list.innerHTML += `
            <div class="cart-row">
                <img src="${it.img}">
                <div class="cart-item-info"><strong>${it.name}</strong><br><span>${it.price} ج.م</span></div>
                <div class="qty-control" style="margin-bottom:0;">
                    <button class="qty-btn-outline" onclick="changeQtyInCart(${idx}, -1)">-</button>
                    <span class="qty-val" style="font-size:16px;">${it.qty}</span>
                    <button class="qty-btn-outline" onclick="changeQtyInCart(${idx}, 1)">+</button>
                </div>
                <button class="delete-btn" style="background:transparent; border:none; color:#ff4d4d; font-size:20px; cursor:pointer;" onclick="del(${idx})">🗑️</button>
            </div>`;
        });
    }
    document.getElementById("total-val").innerText = sum;
}

function changeQtyInCart(i, delta) { cartList[i].qty += delta; if (cartList[i].qty < 1) cartList[i].qty = 1; updateCartUI(); updateCartCounter(); }
function del(i) { cartList.splice(i, 1); updateCartUI(); updateCartCounter(); }

function validateCheckout() {
    const name = document.getElementById("client-name").value.trim();
    const phone = document.getElementById("client-tel").value.trim();
    if (name.length < 3) { showToast("الرجاء كتابة الاسم بشكل صحيح.", "error"); return false; }
    if (phone.length !== 11 || isNaN(phone)) { showToast("رقم الهاتف يجب أن يتكون من 11 رقماً.", "error"); return false; }
    if (cartList.length === 0) { showToast("السلة فارغة!", "error"); return false; }
    return true;
}

function getOrderDetails() {
    let orderDetails = "";
    cartList.forEach(item => { orderDetails += `\n🔸 ${item.name} (الكمية: ${item.qty} ${item.unit})`; });
    return orderDetails;
}

function showCheckoutSuccess() { closeCartFullscreen(); document.getElementById("checkout-success-modal").classList.remove("hidden"); }
function closeCheckoutSuccess() { document.getElementById("checkout-success-modal").classList.add("hidden"); }

document.getElementById("order-submit-telegram").onclick = () => {
    if (!validateCheckout()) return;
    const name = document.getElementById("client-name").value.trim();
    const phone = document.getElementById("client-tel").value.trim();
    const address = document.getElementById("client-address").value.trim();
    const btn = document.getElementById("order-submit-telegram");
    btn.innerHTML = "⏳ جاري الإرسال..."; btn.disabled = true;

    const total = document.getElementById("total-val").innerText;
    const addressText = address ? `\n📍 *العنوان:* ${address}` : "";
    const message = `🚨 *طلب جديد* 🚨\n\n👤 *العميل:* ${name}\n📞 *الرقم:* ${phone}${addressText}\n\n🛒 *الطلبات:*${getOrderDetails()}\n\n💰 *الإجمالي:* ${total} جنيه`;

    const botToken = "8768344325:AAH1JKJEc7tsj2ibs0mSM8aEJHlQ8XKSG6Y"; 
    const chatId = "6857245909";
    
    fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: chatId, text: message, parse_mode: "Markdown" }) })
    .then(r => {
        if(r.ok) { cartList = []; updateCartCounter(); showCheckoutSuccess(); } 
        else { showToast("حدث خطأ في الإرسال.", "error"); }
    })
    .catch(() => { showToast("تأكد من اتصالك بالإنترنت.", "error"); })
    .finally(() => { btn.innerHTML = 'إتمام الطلب (مباشر)'; btn.disabled = false; });
};

document.getElementById("order-submit-whatsapp").onclick = () => {
    if (!validateCheckout()) return;
    const name = document.getElementById("client-name").value.trim();
    const phone = document.getElementById("client-tel").value.trim();
    const address = document.getElementById("client-address").value.trim();
    const total = document.getElementById("total-val").innerText;
    
    const addressText = address ? `\n*📍 العنوان:* ${address}` : "";
    const whatsappMessage = `*طلب جديد 🏗️*\n\n*👤 العميل:* ${name}\n*📞 الرقم:* ${phone}${addressText}\n\n*🛒 الطلبات:*${getOrderDetails()}\n\n*💰 الإجمالي:* ${total} جنيه`;

    window.open(`https://wa.me/201016833267?text=${encodeURIComponent(whatsappMessage)}`, "_blank");
    cartList = []; updateCartCounter(); showCheckoutSuccess(); 
};