// Sabor & Brasa — Cozinha Contemporânea — interações da página
(function(){
  "use strict";

  /* ---------------- Dados do cardápio (fictícios) ---------------- */
  var CATEGORIES = [
    { id:"entradas",   label:"Entradas" },
    { id:"principais", label:"Principais" },
    { id:"sobremesas", label:"Sobremesas" },
    { id:"bebidas",    label:"Bebidas" }
  ];

  var MENU = [
    { id:"e1", cat:"entradas", name:"Burrata defumada", price:48, tags:["Vegetariano"],
      desc:"Tomates confitados, pesto de manjericão e focaccia da casa tostada na brasa." },
    { id:"e2", cat:"entradas", name:"Tartar de atum", price:56, tags:["Chef"],
      desc:"Abacate, gergelim torrado, ponzu cítrico e chips crocantes de raízes." },
    { id:"e3", cat:"entradas", name:"Croqueta de costela", price:39, tags:["Da brasa"],
      desc:"Costela desfiada por horas, aioli de páprica defumada e ervas frescas." },
    { id:"e4", cat:"entradas", name:"Salada de pera grelhada", price:42, tags:["Vegetariano"],
      desc:"Folhas amargas, gorgonzola, nozes caramelizadas e mel de abelhas nativas." },
    { id:"e5", cat:"entradas", name:"Camarões na brasa", price:62, tags:["Da brasa"],
      desc:"Manteiga de alho confitado, limão siciliano e pão de fermentação natural." },

    { id:"p1", cat:"principais", name:"Filé na brasa", price:98, tags:["Chef","Da brasa"],
      desc:"Purê de mandioquinha, cogumelos salteados e demi-glace de vinho tinto." },
    { id:"p2", cat:"principais", name:"Salmão grelhado", price:92, tags:[],
      desc:"Risoto de limão siciliano, aspargos na brasa e azeite de ervas." },
    { id:"p3", cat:"principais", name:"Risoto de cogumelos", price:74, tags:["Vegetariano"],
      desc:"Cogumelos frescos da estação, parmesão curado e toque de azeite trufado." },
    { id:"p4", cat:"principais", name:"Costelinha glaceada", price:84, tags:["Picante leve"],
      desc:"Glace de mel e pimenta, farofa crocante e vinagrete de abacaxi grelhado." },
    { id:"p5", cat:"principais", name:"Massa fresca da casa", price:68, tags:["Vegetariano"],
      desc:"Molho de tomate rústico, stracciatella cremosa e manjericão colhido na hora." },
    { id:"p6", cat:"principais", name:"Peixe branco do dia", price:88, tags:["Chef"],
      desc:"Beurre blanc de maracujá, legumes da estação e farofa de castanhas." },

    { id:"s1", cat:"sobremesas", name:"Cheesecake basco", price:34, tags:[],
      desc:"Centro cremoso, topo caramelizado e calda de frutas vermelhas." },
    { id:"s2", cat:"sobremesas", name:"Brownie 70% cacau", price:32, tags:[],
      desc:"Sorvete de baunilha, nibs de cacau e flor de sal." },
    { id:"s3", cat:"sobremesas", name:"Crème brûlée de cumaru", price:36, tags:["Chef"],
      desc:"Baunilha brasileira, casquinha de caramelo e biscoito amanteigado." },
    { id:"s4", cat:"sobremesas", name:"Pavlova da estação", price:38, tags:[],
      desc:"Merengue leve, creme de limão e frutas frescas do dia." },
    { id:"s5", cat:"sobremesas", name:"Sorvete artesanal", price:24, tags:["Vegetariano"],
      desc:"Dois sabores do dia, feitos na casa com frutas da estação." },

    { id:"b1", cat:"bebidas", name:"Mocktail Brasa", price:26, tags:["Chef","Sem álcool"],
      desc:"Abacaxi grelhado, limão, água tônica e alecrim defumado." },
    { id:"b2", cat:"bebidas", name:"Limonada de capim-santo", price:16, tags:["Sem álcool"],
      desc:"Capim-santo fresco, gengibre e um toque de mel." },
    { id:"b3", cat:"bebidas", name:"Suco de maracujá com hortelã", price:15, tags:["Sem álcool"],
      desc:"Polpa fresca batida na hora, bem gelado." },
    { id:"b4", cat:"bebidas", name:"Chá gelado de hibisco", price:17, tags:["Sem álcool"],
      desc:"Hibisco, laranja e especiarias, adoçado na medida." },
    { id:"b5", cat:"bebidas", name:"Café coado da casa", price:10, tags:[],
      desc:"Grãos selecionados, coado na hora para fechar a refeição." },
    { id:"b6", cat:"bebidas", name:"Água mineral", price:8, tags:[],
      desc:"Com ou sem gás, garrafa de 500 ml." }
  ];

  var FAQ = [
    { q:"Preciso reservar para jantar?",
      a:"Recomendamos, principalmente de quinta a sábado. Com a reserva feita pelo site, sua mesa fica guardada por até 15 minutos após o horário marcado. Sem reserva, atendemos por ordem de chegada, conforme a lotação do salão." },
    { q:"Vocês fazem delivery?",
      a:"Sim. Você monta o pedido pelo cardápio aqui do site e escolhe entrega ou retirada. A taxa de entrega é de R$ 9,90 e fica gratuita em pedidos acima de R$ 150. O tempo médio é de 40 a 60 minutos, dependendo do bairro." },
    { q:"Quais são os horários da casa?",
      a:"De terça a sexta, almoço das 11h30 às 15h e jantar das 18h às 23h. Aos sábados, das 12h às 23h30, e aos domingos, das 12h às 17h. Às segundas a brasa descansa: casa fechada." },
    { q:"Posso reservar para um grupo ou evento?",
      a:"Pode. Para grupos acima de 10 pessoas, aniversários e eventos, indique na observação da reserva quantas pessoas são e o que você imagina — montamos uma proposta com menu fechado e espaço reservado." },
    { q:"E se eu tiver alguma restrição alimentar?",
      a:"Avise nas observações do pedido ou da reserva. Temos opções vegetarianas no cardápio e a cozinha adapta vários pratos para restrições como glúten e lactose, sempre que possível." },
    { q:"Como cancelo ou altero minha reserva?",
      a:"Sem problema: basta avisar com pelo menos 2 horas de antecedência para liberarmos a mesa. Em uma versão real deste site, esse aviso chegaria direto ao restaurante pelo canal de atendimento." }
  ];

  /* ---------------- Utilidades ---------------- */
  function $(s, el){ return (el || document).querySelector(s); }
  function $all(s, el){ return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function money(v){
    return v.toLocaleString("pt-BR", { style:"currency", currency:"BRL" });
  }
  function esc(s){
    return String(s).replace(/[&<>"']/g, function(c){
      return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c];
    });
  }
  function dishById(id){
    for (var i = 0; i < MENU.length; i++) if (MENU[i].id === id) return MENU[i];
    return null;
  }

  /* ---------------- Header ---------------- */
  var header = $("#header");
  function onScroll(){ header.classList.toggle("scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive:true });
  onScroll();

  /* ---------------- Marquee ---------------- */
  var words = ["Brasa viva","Ingredientes da estação","Cozinha autoral","Mesa para celebrar","Delivery e retirada"];
  var track = $("#marqueeTrack");
  var seq = words.map(function(w){ return "<span>" + esc(w) + "</span><i>✦</i>"; }).join("");
  track.innerHTML = seq + seq + seq + seq;

  /* ---------------- Cardápio + filtros ---------------- */
  var filtersEl = $("#filters");
  var menuGrid = $("#menuGrid");
  var activeCat = "entradas";

  CATEGORIES.forEach(function(cat){
    var b = document.createElement("button");
    b.type = "button";
    b.className = "filter-btn";
    b.textContent = cat.label;
    b.setAttribute("aria-pressed", cat.id === activeCat ? "true" : "false");
    b.addEventListener("click", function(){
      activeCat = cat.id;
      $all(".filter-btn", filtersEl).forEach(function(x){
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      renderMenu();
    });
    filtersEl.appendChild(b);
  });

  function tagClass(t){
    if (t === "Chef") return "tag gold";
    if (t.indexOf("Picante") === 0) return "tag hot";
    return "tag";
  }

  function renderMenu(){
    var items = MENU.filter(function(d){ return d.cat === activeCat; });
    menuGrid.innerHTML = items.map(function(d, i){
      var tags = d.tags.length
        ? '<div class="tags">' + d.tags.map(function(t){
            return '<span class="' + tagClass(t) + '">' + esc(t) + "</span>";
          }).join("") + "</div>"
        : "";
      return '<article class="dish" style="animation-delay:' + (i * 60) + 'ms">' +
        '<div class="dish-top"><h3>' + esc(d.name) + '</h3><span class="dots" aria-hidden="true"></span>' +
        '<span class="price"><small>R$</small> ' + d.price.toFixed(2).replace(".", ",") + "</span></div>" +
        "<p>" + esc(d.desc) + "</p>" + tags +
        '<button type="button" class="add-btn" data-add="' + d.id + '" aria-label="Adicionar ' + esc(d.name) + ' ao pedido">' +
        '<span aria-hidden="true">＋</span> Adicionar</button>' +
      "</article>";
    }).join("");

    $all("[data-add]", menuGrid).forEach(function(btn){
      btn.addEventListener("click", function(){
        addToCart(btn.getAttribute("data-add"));
        var original = btn.innerHTML;
        btn.classList.add("added");
        btn.innerHTML = '<span aria-hidden="true">✓</span> Adicionado';
        setTimeout(function(){
          btn.classList.remove("added");
          btn.innerHTML = original;
        }, 1100);
      });
    });
  }
  renderMenu();

  /* ---------------- Carrinho / pedido ---------------- */
  var cart = {};            // id -> quantidade
  var fulfillment = "entrega";
  var DELIVERY_FEE = 9.90;
  var FREE_ABOVE = 150;

  var cartCount = $("#cartCount");
  var cartBar = $("#cartBar");
  var cartBarCount = $("#cartBarCount");
  var cartBarTotal = $("#cartBarTotal");
  var drawer = $("#drawer");
  var scrim = $("#scrim");
  var drawerBody = $("#drawerBody");
  var drawerFoot = $("#drawerFoot");
  var toast = $("#toast");
  var toastTimer = null;
  var lastFocus = null;

  function cartItems(){
    return Object.keys(cart).filter(function(id){ return cart[id] > 0; })
      .map(function(id){ return { dish:dishById(id), qty:cart[id] }; });
  }
  function cartQty(){ return cartItems().reduce(function(s, i){ return s + i.qty; }, 0); }
  function cartSubtotal(){
    return cartItems().reduce(function(s, i){ return s + i.dish.price * i.qty; }, 0);
  }
  function deliveryFee(){
    if (fulfillment !== "entrega" || cartQty() === 0) return 0;
    return cartSubtotal() >= FREE_ABOVE ? 0 : DELIVERY_FEE;
  }

  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 2200);
  }

  function syncCartUI(){
    var qty = cartQty();
    var total = cartSubtotal() + deliveryFee();
    cartCount.textContent = qty;
    cartCount.classList.toggle("show", qty > 0);
    var barVisible = qty > 0 && !drawer.classList.contains("show");
    cartBar.hidden = !barVisible;
    cartBar.classList.toggle("show", barVisible);
    cartBarCount.textContent = qty + (qty === 1 ? " item" : " itens");
    cartBarTotal.textContent = money(total);
    $("#cartLive").textContent = qty
      ? "Pedido com " + qty + (qty === 1 ? " item" : " itens") + ", total " + money(total)
      : "";
  }

  function addToCart(id){
    cart[id] = (cart[id] || 0) + 1;
    syncCartUI();
    if (drawer.classList.contains("show")) renderDrawer();
    showToast(dishById(id).name + " entrou no seu pedido");
  }

  function setQty(id, qty){
    if (qty <= 0) delete cart[id]; else cart[id] = qty;
    syncCartUI();
    renderDrawer();
  }

  function renderDrawer(){
    var items = cartItems();
    if (!items.length) {
      drawerBody.innerHTML =
        '<div class="cart-empty"><span class="serif">Seu pedido está vazio</span>' +
        "Passe pelo cardápio e toque em “Adicionar” nos pratos que derem água na boca.</div>";
      drawerFoot.innerHTML = '<button type="button" class="btn btn-green" id="goMenu">Ver o cardápio</button>';
      $("#goMenu").addEventListener("click", function(){
        closeDrawer();
        document.getElementById("cardapio").scrollIntoView({ behavior:"smooth" });
      });
      return;
    }

    var subtotal = cartSubtotal();
    var fee = deliveryFee();
    var missing = FREE_ABOVE - subtotal;

    drawerBody.innerHTML =
      items.map(function(i){
        return '<div class="cart-line">' +
          "<div><h4>" + esc(i.dish.name) + '</h4><div class="unit">' + money(i.dish.price) + " cada</div></div>" +
          '<span class="line-total">' + money(i.dish.price * i.qty) + "</span>" +
          '<span class="qty">' +
            '<button type="button" data-dec="' + i.dish.id + '" aria-label="Diminuir ' + esc(i.dish.name) + '">−</button>' +
            "<output aria-label=\"Quantidade de " + esc(i.dish.name) + '\">' + i.qty + "</output>" +
            '<button type="button" data-inc="' + i.dish.id + '" aria-label="Aumentar ' + esc(i.dish.name) + '">+</button>' +
          "</span>" +
        "</div>";
      }).join("") +
      '<div class="segmented" role="group" aria-label="Forma de recebimento">' +
        '<button type="button" data-ful="entrega" aria-pressed="' + (fulfillment === "entrega") + '">Entrega</button>' +
        '<button type="button" data-ful="retirada" aria-pressed="' + (fulfillment === "retirada") + '">Retirada na casa</button>' +
      "</div>" +
      (fulfillment === "entrega"
        ? (fee === 0
            ? '<p class="free-note">Você ganhou entrega gratuita neste pedido.</p>'
            : '<p class="free-note">Faltam ' + money(missing) + " para a entrega sair gratuita.</p>")
        : '<p class="free-note">Retirada no balcão, sem taxa. Avisamos quando estiver pronto.</p>') +
      '<div class="field"><label for="orderNotes">Observações do pedido</label>' +
      '<textarea id="orderNotes" placeholder="Ponto da carne, sem coentro, alguma restrição…"></textarea></div>' +
      '<dl class="totals">' +
        "<div><dt>Subtotal</dt><dd>" + money(subtotal) + "</dd></div>" +
        "<div><dt>" + (fulfillment === "entrega" ? "Taxa de entrega" : "Retirada") + "</dt><dd>" +
          (fee === 0 ? "Grátis" : money(fee)) + "</dd></div>" +
        '<div class="grand"><dt>Total</dt><dd>' + money(subtotal + fee) + "</dd></div>" +
      "</dl>";

    drawerFoot.innerHTML =
      '<button type="button" class="btn btn-terra" id="confirmOrder">Confirmar pedido · ' + money(subtotal + fee) + "</button>" +
      '<p class="demo-note" style="margin-top:10px">Demonstração: nenhum pedido é enviado de verdade.</p>';

    $all("[data-inc]", drawerBody).forEach(function(b){
      b.addEventListener("click", function(){
        var id = b.getAttribute("data-inc"); setQty(id, (cart[id] || 0) + 1);
      });
    });
    $all("[data-dec]", drawerBody).forEach(function(b){
      b.addEventListener("click", function(){
        var id = b.getAttribute("data-dec"); setQty(id, (cart[id] || 0) - 1);
      });
    });
    $all("[data-ful]", drawerBody).forEach(function(b){
      b.addEventListener("click", function(){
        fulfillment = b.getAttribute("data-ful");
        syncCartUI(); renderDrawer();
      });
    });
    $("#confirmOrder").addEventListener("click", confirmOrder);
  }

  function confirmOrder(){
    var items = cartItems();
    if (!items.length) return;
    var notesEl = $("#orderNotes");
    var notes = notesEl ? notesEl.value.trim() : "";
    var subtotal = cartSubtotal();
    var fee = deliveryFee();
    var code = "SB-" + Math.floor(1000 + Math.random() * 9000);

    drawerBody.innerHTML =
      '<div class="success">' +
        '<div class="seal"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5 9.5 17.5 19.5 6.5"/></svg></div>' +
        "<h3>Pedido confirmado!</h3>" +
        "<p>É assim que o cliente veria a confirmação. Nesta demonstração, nada foi enviado — mas o fluxo está prontinho para ligar no atendimento real da casa.</p>" +
        '<dl class="summary">' +
          '<div class="code"><dt>Código do pedido</dt><dd>' + code + "</dd></div>" +
          items.map(function(i){
            return "<div><dt>" + i.qty + "× " + esc(i.dish.name) + "</dt><dd>" + money(i.dish.price * i.qty) + "</dd></div>";
          }).join("") +
          "<div><dt>Recebimento</dt><dd>" + (fulfillment === "entrega" ? "Entrega" : "Retirada na casa") + "</dd></div>" +
          "<div><dt>Taxa</dt><dd>" + (fee === 0 ? "Grátis" : money(fee)) + "</dd></div>" +
          (notes ? "<div><dt>Observações</dt><dd>" + esc(notes) + "</dd></div>" : "") +
          "<div><dt>Total</dt><dd>" + money(subtotal + fee) + "</dd></div>" +
        "</dl>" +
      "</div>";
    drawerFoot.innerHTML = '<button type="button" class="btn btn-green" id="orderDone">Voltar ao cardápio</button>';

    cart = {};
    syncCartUI();
    $("#orderDone").addEventListener("click", function(){
      closeDrawer();
      document.getElementById("cardapio").scrollIntoView({ behavior:"smooth" });
    });
  }

  function openDrawer(){
    lastFocus = document.activeElement;
    renderDrawer();
    drawer.classList.add("show");
    scrim.classList.add("show");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    syncCartUI();
    $("#drawerClose").focus();
  }
  function closeDrawer(){
    drawer.classList.remove("show");
    scrim.classList.remove("show");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    syncCartUI();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $("#cartOpenBtn").addEventListener("click", openDrawer);
  $("#cartBarBtn").addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", closeDrawer);
  scrim.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && drawer.classList.contains("show")) closeDrawer();
  });
  syncCartUI();

  /* ---------------- Reserva ---------------- */
  var people = 2;
  var peopleOut = $("#peopleOut");
  function renderPeople(){
    peopleOut.textContent = people + (people === 1 ? " pessoa" : " pessoas");
  }
  $("#peopleMinus").addEventListener("click", function(){
    people = Math.max(1, people - 1); renderPeople();
  });
  $("#peoplePlus").addEventListener("click", function(){
    people = Math.min(20, people + 1); renderPeople();
  });
  renderPeople();

  var dateInput = $("#rDate");
  var today = new Date();
  var iso = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");
  dateInput.min = iso;

  var whatsInput = $("#rWhats");
  whatsInput.addEventListener("input", function(){
    var d = whatsInput.value.replace(/\D/g, "").slice(0, 11);
    var out = d;
    if (d.length > 2) out = "(" + d.slice(0, 2) + ") " + d.slice(2);
    if (d.length > 7) out = "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
    else if (d.length > 6) out = "(" + d.slice(0, 2) + ") " + d.slice(2, 6) + "-" + d.slice(6);
    whatsInput.value = out;
  });

  function setInvalid(id, invalid){
    document.getElementById(id).classList.toggle("invalid", invalid);
    return !invalid;
  }
  ["rName", "rWhats", "rDate", "rTime"].forEach(function(id){
    document.getElementById(id).addEventListener("input", function(){
      this.closest(".field").classList.remove("invalid");
    });
    document.getElementById(id).addEventListener("change", function(){
      this.closest(".field").classList.remove("invalid");
    });
  });

  $("#reserveForm").addEventListener("submit", function(e){
    e.preventDefault();
    var name = $("#rName").value.trim();
    var whatsDigits = whatsInput.value.replace(/\D/g, "");
    var dateVal = dateInput.value;
    var timeVal = $("#rTime").value;
    var occasion = $("#rOccasion").value;
    var notes = $("#rNotes").value.trim();

    var ok = true;
    ok = setInvalid("f-name", name.length < 2) && ok;
    ok = setInvalid("f-whats", whatsDigits.length < 10 || whatsDigits.length > 11) && ok;
    ok = setInvalid("f-date", !dateVal || dateVal < iso) && ok;
    ok = setInvalid("f-time", !timeVal) && ok;

    if (!ok) {
      var firstBad = $(".field.invalid input, .field.invalid select");
      if (firstBad) firstBad.focus();
      showToast("Confira os campos destacados para confirmar");
      return;
    }

    var parts = dateVal.split("-");
    var dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    var dateLabel = dateObj.toLocaleDateString("pt-BR", {
      weekday:"long", day:"numeric", month:"long"
    });
    dateLabel = dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1);
    var code = "SB-" + Math.floor(1000 + Math.random() * 9000);
    var firstName = name.split(" ")[0];

    $("#reserveForm").hidden = true;
    var success = $("#reserveSuccess");
    success.hidden = false;
    success.innerHTML =
      '<div class="success">' +
        '<div class="seal"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5 9.5 17.5 19.5 6.5"/></svg></div>' +
        "<h3>Mesa reservada, " + esc(firstName) + "!</h3>" +
        "<p>Sua mesa estará esperando. Nesta demonstração a confirmação fica só nesta tela — numa versão real, ela chegaria no seu WhatsApp.</p>" +
        '<dl class="summary">' +
          '<div class="code"><dt>Código da reserva</dt><dd>' + code + "</dd></div>" +
          "<div><dt>Nome</dt><dd>" + esc(name) + "</dd></div>" +
          "<div><dt>WhatsApp</dt><dd>" + esc(whatsInput.value) + "</dd></div>" +
          "<div><dt>Data</dt><dd>" + esc(dateLabel) + "</dd></div>" +
          "<div><dt>Horário</dt><dd>" + esc(timeVal) + "</dd></div>" +
          "<div><dt>Pessoas</dt><dd>" + people + (people === 1 ? " pessoa" : " pessoas") + "</dd></div>" +
          (occasion ? "<div><dt>Ocasião</dt><dd>" + esc(occasion) + "</dd></div>" : "") +
          (notes ? "<div><dt>Observações</dt><dd>" + esc(notes) + "</dd></div>" : "") +
        "</dl>" +
        '<button type="button" class="btn btn-green" id="newReserve" style="width:100%">Fazer outra reserva</button>' +
      "</div>";

    $("#newReserve").addEventListener("click", function(){
      success.hidden = true;
      success.innerHTML = "";
      var form = $("#reserveForm");
      form.reset();
      people = 2; renderPeople();
      form.hidden = false;
      $("#rName").focus();
    });

    success.scrollIntoView({ behavior:"smooth", block:"center" });
  });

  /* ---------------- FAQ ---------------- */
  var faqList = $("#faqList");
  faqList.innerHTML = FAQ.map(function(item, i){
    return '<div class="faq-item' + (i === 0 ? " open" : "") + '">' +
      '<button type="button" class="faq-q" aria-expanded="' + (i === 0 ? "true" : "false") + '">' +
        "<span>" + esc(item.q) + "</span>" +
        '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span>' +
      "</button>" +
      '<div class="faq-a"><div><p>' + esc(item.a) + "</p></div></div>" +
    "</div>";
  }).join("");

  $all(".faq-q", faqList).forEach(function(btn){
    btn.addEventListener("click", function(){
      var item = btn.parentElement;
      var willOpen = !item.classList.contains("open");
      $all(".faq-item", faqList).forEach(function(it){
        it.classList.remove("open");
        $(".faq-q", it).setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
})();
